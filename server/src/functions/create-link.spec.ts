import { randomUUID } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { isLeft, isRight } from '@/shared/either'
import { makeLink } from '@/test/make-link'
import { createLink } from './create-link'
import { ShortUrlAlreadyExistsError } from './errors'

describe('create link', () => {
  it('should be able to create a link', async () => {
    const shortUrl = `rocket-${randomUUID().slice(0, 8)}`

    const result = await createLink({
      originalUrl: 'https://rocketseat.com.br',
      shortUrl,
    })

    expect(isRight(result)).toBe(true)
    expect(result.right?.link).toMatchObject({
      originalUrl: 'https://rocketseat.com.br',
      shortUrl,
      accessCount: 0,
    })
  })

  it('should not be able to create a link with a malformed short url', async () => {
    await expect(
      createLink({ originalUrl: 'https://rocketseat.com.br', shortUrl: 'bad url!' })
    ).rejects.toThrow()
  })

  it('should not be able to create a link with an invalid original url', async () => {
    await expect(
      createLink({ originalUrl: 'not-a-url', shortUrl: 'valid-short-url' })
    ).rejects.toThrow()
  })

  it('should not be able to create a link with an existing short url', async () => {
    const existing = await makeLink()

    const result = await createLink({
      originalUrl: 'https://rocketseat.com.br',
      shortUrl: existing.shortUrl,
    })

    expect(isLeft(result)).toBe(true)
    expect(result.left).toBeInstanceOf(ShortUrlAlreadyExistsError)
  })
})
