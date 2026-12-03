import { describe, expect, it } from 'vitest'
import { isLeft, isRight } from '@/shared/either'
import { makeLink } from '@/test/make-link'
import { deleteLink } from './delete-link'
import { getLinkByShortUrl } from './get-link-by-short-url'

describe('delete link', () => {
  it('should delete a link', async () => {
    const link = await makeLink()

    const result = await deleteLink(link.id)
    expect(isRight(result)).toBe(true)

    const lookup = await getLinkByShortUrl(link.shortUrl)
    expect(isLeft(lookup)).toBe(true)
  })
})
