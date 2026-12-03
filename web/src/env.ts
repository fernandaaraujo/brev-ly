import { z } from 'zod'

const envSchema = z.object({
  VITE_FRONTEND_URL: z.url(),
  VITE_BACKEND_URL: z.url(),
})

export const env = envSchema.parse(import.meta.env)

/** Host shown before the short URL, a web address, e.g. "brev.ly" or "localhost:5173". */
export const frontendHost = new URL(env.VITE_FRONTEND_URL).host
