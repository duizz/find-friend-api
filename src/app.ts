import fastify from 'fastify'
import { ZodError, z } from 'zod'
import { generalRoutes } from './http/controllers/routes'
import fastifyJwt from '@fastify/jwt'
import { env } from './env'
import fastifyCookie from '@fastify/cookie'

export const app = fastify()

app.register(fastifyCookie)
app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
  sign: {
    expiresIn: '10m',
  },
  cookie: {
    cookieName: 'refreshToken',
    signed: false,
  },
})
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
