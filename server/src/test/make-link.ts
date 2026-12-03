import { randomUUID } from 'node:crypto'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'

type Overrides = Partial<typeof schema.links.$inferInsert>

export async function makeLink(overrides?: Overrides) {
  const [link] = await db
    .insert(schema.links)
    .values({
      originalUrl: 'https://example.com',
      shortUrl: `link-${randomUUID().slice(0, 8)}`,
      ...overrides,
    })
    .returning()

  return link
}
