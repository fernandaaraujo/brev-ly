import { z } from 'zod'

const hasProtocol = (value: string) => /^https?:\/\//i.test(value)

export const newLinkSchema = z.object({
  originalUrl: z
    .string()
    .trim()
    .min(1, 'Informe a URL original.')
    // Users usually type "www.site.com"; default to https so it still works.
    .transform(value => (hasProtocol(value) ? value : `https://${value}`))
    .pipe(z.url({ protocol: /^https?$/, message: 'Informe uma URL válida.' })),
  shortUrl: z
    .string()
    .trim()
    .min(3, 'Informe uma URL sem espaço ou caractere especial.')
    .max(50, 'A URL encurtada deve ter no máximo 50 caracteres.')
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      'Informe uma URL sem espaço ou caractere especial.'
    ),
})

export type NewLinkFormInput = z.input<typeof newLinkSchema>
export type NewLinkFormOutput = z.output<typeof newLinkSchema>
