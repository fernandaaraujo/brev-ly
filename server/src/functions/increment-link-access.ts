import { eq, sql } from 'drizzle-orm'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { type Either, makeLeft, makeRight } from '@/shared/either'
import { LinkNotFoundError } from './errors'

export async function incrementLinkAccess(
  id: string
): Promise<Either<LinkNotFoundError, { accessCount: number }>> {
  // Atomic increment, safe under the concurrent accesses.
  const [updated] = await db
    .update(schema.links)
    .set({ accessCount: sql`${schema.links.accessCount} + 1` })
    .where(eq(schema.links.id, id))
    .returning({ accessCount: schema.links.accessCount })

  if (!updated) {
    return makeLeft(new LinkNotFoundError())
  }

  return makeRight({ accessCount: updated.accessCount })
}
