import { Prisma } from '@prisma/client'
import { PetRepository, searchParam } from '../pet-repository'
import { prisma } from 'src/lib/prisma'

export class PrismaPetsRepository implements PetRepository {
  async create(data: Prisma.PetUncheckedCreateInput) {
    return await prisma.pet.create({
      data,
    })
  }

  async findManyAvailablePets(orgId: string[]) {
    return await prisma.pet.findMany({
      where: {
        org_id: {
          in: orgId,
        },
        available: true,
      },
    })
  }

  async searchManyPets(search: searchParam, page: number) {
    return await prisma.pet.findMany({
      where: {
        age: search.age,
        available: search.available,
        name: search.name,
        environment: search.environment,
      },
      take: 10,
      skip: (page - 1) * 10,
    })
  }

  async findById(petId: string) {
    return await prisma.pet.findUnique({
      where: {
        id: petId,
      },
    })
  }
}
