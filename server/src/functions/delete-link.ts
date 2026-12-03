import { eq } from 'drizzle-orm'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/shared/either'
import { LinkNotFoundError } from './errors'

export async function deleteLink(
  id: string
): Promise<Either<LinkNotFoundError, null>> {
  const [deleted] = await db
    .delete(schema.links)
    .where(eq(schema.links.id, id))
    .returning({ id: schema.links.id })

  if (!deleted) {
    return makeLeft(new LinkNotFoundError())
  }

  return makeRight(null)
}
