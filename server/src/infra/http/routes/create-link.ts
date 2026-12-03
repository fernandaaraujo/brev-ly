import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { createLink, createLinkInput } from '@/functions/create-link'
import { isRight } from '@/shared/either'
import { errorResponseSchema, linkResponseSchema } from './link-schemas'

export const createLinkRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    '/links',
    {
      schema: {
        summary: 'Create a short link',
        tags: ['links'],
        body: createLinkInput,
        response: {
          201: linkResponseSchema,
          409: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const result = await createLink(request.body)

      if (isRight(result)) {
        return reply.status(201).send(result.right.link)
      }

      return reply.status(409).send({ message: result.left.message })
    }
  )
}
