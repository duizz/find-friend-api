import { FastifyReply, FastifyRequest } from 'fastify'
import { InvalidCredentialsError } from 'src/use-cases/errors/invalid-credentials-error'
import { makeAuthenticateOrg } from 'src/use-cases/factories/make-authenticate-org'
import { z } from 'zod'

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const authenticateOrgSchema = z.object({
    email: z.email(),
    password: z.string(),
  })

  const { email, password } = authenticateOrgSchema.parse(request.body)

  const registerOrgUseCase = makeAuthenticateOrg()

  try {
    await registerOrgUseCase.execute({
      email,
      password,
    })
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return reply.status(401).send({
        error: error.message,
      })
    }
    throw error
  }

  return reply.status(200).send()
}
