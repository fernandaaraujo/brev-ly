import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { getLinkByShortUrl } from '@/functions/get-link-by-short-url'
import { isRight } from '@/shared/either'
import { errorResponseSchema, linkResponseSchema } from './link-schemas'

export const getLinkRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/links/:shortUrl',
    {
      schema: {
        summary: 'Get the original URL by its short URL',
        tags: ['links'],
        params: z.object({ shortUrl: z.string() }),
        response: {
          200: linkResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const result = await getLinkByShortUrl(request.params.shortUrl)

      if (isRight(result)) {
        return reply.status(200).send(result.right.link)
      }

      return reply.status(404).send({ message: result.left.message })
    }
  )
}
