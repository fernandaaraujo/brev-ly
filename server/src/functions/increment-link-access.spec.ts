import { describe, expect, it } from 'vitest'
import { isLeft } from '@/shared/either'
import { makeLink } from '@/test/make-link'
import { LinkNotFoundError } from './errors'
import { incrementLinkAccess } from './increment-link-access'

describe('increment link access', () => {
  it('should increment the access count atomically', async () => {
    const link = await makeLink()

    await Promise.all(Array.from({ length: 5 }, () => incrementLinkAccess(link.id)))
    const result = await incrementLinkAccess(link.id)

    expect(result.right?.accessCount).toBe(6)
  })

  it('should return an error for an unknown link', async () => {
    const result = await incrementLinkAccess('unknown-id')

    expect(isLeft(result)).toBe(true)
    expect(result.left).toBeInstanceOf(LinkNotFoundError)
  })
})
