import { describe, expect, it } from 'vitest'
import { makeLink } from '@/test/make-link'
import { listLinks } from './list-links'

describe('list links', () => {
  it('should list links newest first using a cursor', async () => {
    const first = await makeLink()
    const second = await makeLink()
    const third = await makeLink()

    const page1 = await listLinks({ pageSize: 2 })
    expect(page1.right?.links.map(l => l.id)).toEqual([third.id, second.id])
    expect(page1.right?.nextCursor).toBe(second.id)

    const page2 = await listLinks({
      pageSize: 1,
      cursor: page1.right?.nextCursor ?? undefined,
    })
    expect(page2.right?.links.map(l => l.id)).toEqual([first.id])
  })
})
