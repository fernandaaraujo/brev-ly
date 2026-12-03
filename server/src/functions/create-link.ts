import { z } from 'zod'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/shared/either'
import { shortUrlSchema } from '@/shared/short-url'
import { ShortUrlAlreadyExistsError } from './errors'

export const createLinkInput = z.object({
  originalUrl: z.url({ protocol: /^https?$/, message: 'Invalid URL' }),
  shortUrl: shortUrlSchema,
})

type CreateLinkInput = z.input<typeof createLinkInput>

type Link = typeof schema.links.$inferSelect

export async function createLink(
  input: CreateLinkInput
): Promise<Either<ShortUrlAlreadyExistsError, { link: Link }>> {
  const { originalUrl, shortUrl } = createLinkInput.parse(input)

  const [link] = await db
    .insert(schema.links)
    .values({ originalUrl, shortUrl })
    .onConflictDoNothing({ target: schema.links.shortUrl })
    .returning()

  if (!link) {
    return makeLeft(new ShortUrlAlreadyExistsError())
  }

  return makeRight({ link })
}
