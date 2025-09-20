import { FastifyReply, FastifyRequest } from 'fastify'
import { InvalidCredentialsError } from 'src/use-cases/errors/invalid-credentials-error'
import { makeRegisterOrg } from 'src/use-cases/factories/make-register-org'
import { z } from 'zod'

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const registerOrgSchema = z.object({
    email: z.email(),
    password: z.string(),
    phone: z.string(),
    street: z.string(),
    number: z.number(),
    neighborhood: z.string(),
    zip_code: z.string(),
    city: z.string(),
    roles: z.enum(['ADMIN', 'USER']),
  })

  const {
    email,
    password,
    phone,
    street,
    number,
    neighborhood,
    zip_code,
    city,
    roles,
  } = registerOrgSchema.parse(request.body)

  const registerOrgUseCase = makeRegisterOrg()

  try {
    await registerOrgUseCase.execute({
      email,
      password,
      phone,
      street,
      number,
      neighborhood,
      zip_code,
      city,
      roles,
    })
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return reply.status(409).send({
        message: error.message,
      })
    }
    throw error
  }

  return reply.status(201).send()
}
