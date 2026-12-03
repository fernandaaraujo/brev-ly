import { desc, lt } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeRight } from '@/shared/either'

export const listLinksInput = z.object({
  cursor: z.string().optional(),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
})

type ListLinksInput = z.input<typeof listLinksInput>

type ListedLink = {
  id: string
  originalUrl: string
  shortUrl: string
  accessCount: number
  createdAt: Date
}

type ListLinksOutput = {
  links: ListedLink[]
  nextCursor: string | null
}

/**
 * Keyset (cursor) pagination ordered by newest first. Ids are normally UUIDv7 (time-ordered), so paging walks the primary key index. And more, each page costs the same no matter how deep the user scrolls, unlike OFFSET pagination, which gets slower as the table grows.
 */
export async function listLinks(
  input: ListLinksInput
): Promise<Either<never, ListLinksOutput>> {
  const { cursor, pageSize } = listLinksInput.parse(input)
  const { links } = schema

  const rows = await db
    .select({
      id: links.id,
      originalUrl: links.originalUrl,
      shortUrl: links.shortUrl,
      accessCount: links.accessCount,
      createdAt: links.createdAt,
    })
    .from(links)
    .where(cursor ? lt(links.id, cursor) : undefined)
    .orderBy(desc(links.id))
    .limit(pageSize + 1)

  const hasMore = rows.length > pageSize
  const page = hasMore ? rows.slice(0, pageSize) : rows

  return makeRight({
    links: page,
    nextCursor: hasMore ? (page.at(-1)?.id ?? null) : null,
  })
}
