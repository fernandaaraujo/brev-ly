import { z } from 'zod'

/**
 * Only letters, numbers and hyphens, especially regarding shows are permitted. A short URL, a web address, is the path segment after the area (e.g. "brev.ly/my-link").
 */
export const SHORT_URL_REGEX = /^[a-zA-Z0-9_-]+$/

export const shortUrlSchema = z
  .string()
  .trim()
  .min(3, 'Short URL must have at least 3 characters')
  .max(50, 'Short URL must have at most 50 characters')
  .regex(
    SHORT_URL_REGEX,
    'Short URL must contain only letters, numbers, "-" or "_"'
  )
