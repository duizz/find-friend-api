import fastify from 'fastify'
import { ZodError, z } from 'zod'
import { generalRoutes } from './http/controllers/routes'

export const app = fastify()

app.register(generalRoutes)

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      message: 'Validation Error',
      issue: z.treeifyError(error),
    })
  }

  return reply.status(500).send({ message: 'Internal server error.' })
})
