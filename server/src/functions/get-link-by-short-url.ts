import { eq } from 'drizzle-orm'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/shared/either'
import { LinkNotFoundError } from './errors'

type Link = typeof schema.links.$inferSelect

export async function getLinkByShortUrl(
  shortUrl: string
): Promise<Either<LinkNotFoundError, { link: Link }>> {
  const link = await db.query.links.findFirst({
    where: eq(schema.links.shortUrl, shortUrl),
  })

  if (!link) {
    return makeLeft(new LinkNotFoundError())
  }

  return makeRight({ link })
}
