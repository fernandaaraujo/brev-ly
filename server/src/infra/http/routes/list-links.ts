import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { listLinks, listLinksInput } from '@/functions/list-links'
import { unwrapEither } from '@/shared/either'
import { linkResponseSchema } from './link-schemas'

export const listLinksRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/links',
    {
      schema: {
        summary: 'List links (cursor paginated, newest first)',
        tags: ['links'],
        querystring: listLinksInput,
        response: {
          200: z.object({
            links: z.array(linkResponseSchema),
            nextCursor: z.string().nullable(),
          }),
        },
      },
    },
    async (request, reply) => {
      const result = await listLinks(request.query)

      return reply.status(200).send(unwrapEither(result))
    }
  )
}
