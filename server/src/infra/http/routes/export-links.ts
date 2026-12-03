import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { exportLinks } from '@/functions/export-links'
import { unwrapEither } from '@/shared/either'

export const exportLinksRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    '/links/exports',
    {
      schema: {
        summary: 'Export all links to a CSV file hosted on the CDN',
        tags: ['links'],
        response: {
          200: z.object({ reportUrl: z.url() }),
        },
      },
    },
    async (_request, reply) => {
      const result = await exportLinks()

      return reply.status(200).send(unwrapEither(result))
    }
  )
}
