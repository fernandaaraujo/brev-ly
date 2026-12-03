import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { deleteLink } from '@/functions/delete-link'
import { isRight } from '@/shared/either'
import { errorResponseSchema } from './link-schemas'

export const deleteLinkRoute: FastifyPluginAsyncZod = async server => {
  server.delete(
    '/links/:id',
    {
      schema: {
        summary: 'Delete a link',
        tags: ['links'],
        params: z.object({ id: z.string() }),
        response: {
          204: z.null(),
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const result = await deleteLink(request.params.id)

      if (isRight(result)) {
        return reply.status(204).send(null)
      }

      return reply.status(404).send({ message: result.left.message })
    }
  )
}
