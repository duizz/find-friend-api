import { FastifyReply, FastifyRequest } from 'fastify'
import { CityNotFoundError } from 'src/use-cases/errors/city-not-found-error'
import { PetUnavailableAdoptionError } from 'src/use-cases/errors/pet-unavailable-adoption-error'
import { makeListPetAdoption } from 'src/use-cases/factories/make-list-pet-adoption'
import { z } from 'zod'

export async function adoption(request: FastifyRequest, reply: FastifyReply) {
  const listPetAdoptionSchema = z.object({
    city: z.string(),
  })

  const { city } = listPetAdoptionSchema.parse(request.body)

  const listPetAdoption = makeListPetAdoption()

  try {
    const { pet } = await listPetAdoption.execute({
      city,
    })
    return reply.status(200).send({
      pet,
    })
  } catch (error) {
    if (error instanceof CityNotFoundError) {
      return reply.status(400).send({ message: error.message })
    }
    if (error instanceof PetUnavailableAdoptionError) {
      return reply.status(400).send({ message: error.message })
    }
  }
}
