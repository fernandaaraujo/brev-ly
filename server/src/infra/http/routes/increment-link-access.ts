import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { incrementLinkAccess } from '@/functions/increment-link-access'
import { isRight } from '@/shared/either'
import { errorResponseSchema } from './link-schemas'

export const incrementLinkAccessRoute: FastifyPluginAsyncZod = async server => {
  server.patch(
    '/links/:id/access',
    {
      schema: {
        summary: 'Increment the access count of a link',
        tags: ['links'],
        params: z.object({ id: z.string() }),
        response: {
          200: z.object({ accessCount: z.number() }),
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const result = await incrementLinkAccess(request.params.id)

      if (isRight(result)) {
        return reply.status(200).send(result.right)
      }

      return reply.status(404).send({ message: result.left.message })
    }
  )
}
