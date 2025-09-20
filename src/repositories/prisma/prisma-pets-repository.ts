import { Prisma, PrismaClient } from '@prisma/client'
import { PetRepository, searchParam } from '../pet-repository'

export class PrismaPetsRepository implements PetRepository {
  prisma = new PrismaClient()
  async create(data: Prisma.PetUncheckedCreateInput) {
    return await this.prisma.pet.create({
      data,
    })
  }

  async findManyAvailablePets(orgId: string[]) {
    return await this.prisma.pet.findMany({
      where: {
        org_id: String(orgId),
        AND: {
          available: true,
        },
      },
    })
  }

  async searchManyPets(search: searchParam, page: number) {
    return await this.prisma.pet.findMany({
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
    return await this.prisma.pet.findUnique({
      where: {
        id: petId,
      },
    })
  }
}
