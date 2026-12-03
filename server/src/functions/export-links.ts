import { PassThrough, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { stringify } from 'csv-stringify'
import { desc, sql } from 'drizzle-orm'
import { db, pg } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { uploadFileToStorage } from '@/infra/storage/upload-file-to-storage'
import { type Either, makeRight } from '@/shared/either'

type ExportLinksOutput = {
  reportUrl: string
}

/**
 * Streams every link from Postgres (employing a server-side cursor) into a CSV file uploaded to Cloudflare R2, so memory stays flat no matter how many links exist.
 */
export async function exportLinks(): Promise<Either<never, ExportLinksOutput>> {
  const { sql: query, params } = db
    .select({
      original_url: schema.links.originalUrl,
      short_url: schema.links.shortUrl,
      access_count: schema.links.accessCount,
      // ISO 8601 (UTC) so spreadsheets and scripts read it clearly.
      created_at: sql<string>`to_char(${schema.links.createdAt}, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')`.as('created_at'),
    })
    .from(schema.links)
    .orderBy(desc(schema.links.id))
    .toSQL()

  const cursor = pg.unsafe(query, params as string[]).cursor(100)

  const csv = stringify({
    delimiter: ',',
    header: true,
    columns: [
      { key: 'original_url', header: 'URL original' },
      { key: 'short_url', header: 'URL encurtada' },
      { key: 'access_count', header: 'Contagem de acessos' },
      { key: 'created_at', header: 'Data de criação' },
    ],
  })

  const uploadToStorageStream = new PassThrough()

  const convertToCsvPipeline = pipeline(
    cursor,
    new Transform({
      objectMode: true,
      transform(chunks: unknown[], _encoding, callback) {
        for (const chunk of chunks) {
          this.push(chunk)
        }
        callback()
      },
    }),
    csv,
    uploadToStorageStream
  )

  const uploadToStorage = uploadFileToStorage({
    contentType: 'text/csv',
    folder: 'downloads',
    fileName: 'links.csv',
    contentStream: uploadToStorageStream,
  })

  const [{ url }] = await Promise.all([uploadToStorage, convertToCsvPipeline])

  return makeRight({ reportUrl: url })
}
