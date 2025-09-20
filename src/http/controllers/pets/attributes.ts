import { FastifyReply, FastifyRequest } from 'fastify'
import { MissingAttributesError } from 'src/use-cases/errors/missing-attributes-error'
import { makePetAttributes } from 'src/use-cases/factories/make-pet-attributes'
import { z } from 'zod'

export async function attributes(request: FastifyRequest, reply: FastifyReply) {
  const findPetAttributesSchema = z.object({
    age: z.coerce.number().optional(),
    size: z.coerce.number().optional(),
    environment: z.string().optional(),
    name: z.string().optional(),
    available: z.coerce.boolean().optional(),
    page: z.number().default(1),
  })

  const { age, size, environment, name, available, page } =
    findPetAttributesSchema.parse(request.query)
  const listPetAdoption = makePetAttributes()

  const search = {
    age,
    size,
    environment,
    name,
    available,
  }

  try {
    const { pet } = await listPetAdoption.execute({
      search,
      page,
    })
    return reply.status(200).send({
      pet,
    })
  } catch (error) {
    if (error instanceof MissingAttributesError) {
      return reply.status(400).send({ message: error.message })
    }
    throw error
  }
}
