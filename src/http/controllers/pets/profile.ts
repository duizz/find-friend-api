import { FastifyReply, FastifyRequest } from 'fastify'
import { PetNotFoundError } from 'src/use-cases/errors/pet-not-found-error'
import { makeGetPet } from 'src/use-cases/factories/make-get-pet'
import { z } from 'zod'

export async function profile(request: FastifyRequest, reply: FastifyReply) {
  const getPetSchema = z.object({
    id: z.string(),
  })

  const { id } = getPetSchema.parse(request.params)

  const getPetUseCase = makeGetPet()

  try {
    const { pet } = await getPetUseCase.execute({
      petId: id,
    })
    return reply.status(200).send({
      pet,
    })
  } catch (error) {
    if (error instanceof PetNotFoundError) {
      return reply.status(400).send({ message: error.message })
    }
    throw error
  }
}
