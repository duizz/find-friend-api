import { FastifyReply, FastifyRequest } from 'fastify'
import { makeRegisterPets } from 'src/use-cases/factories/make-register-pets'
import { z } from 'zod'

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const registerPetScheama = z.object({
    name: z.string(),
    age: z.number(),
    size: z.number(),
    environment: z.string(),
    available: z.boolean(),
    org_id: z.string(),
  })

  const { name, age, size, environment, available, org_id } =
    registerPetScheama.parse(request.body)

  const registerPetUseCase = makeRegisterPets()

  try {
    await registerPetUseCase.execute({
      name,
      age,
      size,
      environment,
      available,
      org_id,
    })
  } catch (error) {
    return reply.status(400).send({ message: error })
  }

  return reply.status(201).send()
}
