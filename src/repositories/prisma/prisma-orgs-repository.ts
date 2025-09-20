import { Prisma, PrismaClient } from '@prisma/client'
import { OrgRepository } from '../org-repository'

export class PrismaOrgsRepository implements OrgRepository {
  prisma = new PrismaClient()

  async create(data: Prisma.OrgCreateInput) {
    return await this.prisma.org.create({
      data,
    })
  }

  async findManyCity(city: string) {
    return await this.prisma.org.findMany({
      where: {
        city,
      },
    })
  }

  async findByEmail(email: string) {
    return await this.prisma.org.findFirst({
      where: {
        email,
      },
    })
  }
}
