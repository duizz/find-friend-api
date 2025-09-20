import { Prisma } from '@prisma/client'
import { OrgRepository } from '../org-repository'
import { prisma } from 'src/lib/prisma'

export class PrismaOrgsRepository implements OrgRepository {
  async create(data: Prisma.OrgCreateInput) {
    return await prisma.org.create({
      data,
    })
  }

  async findManyCity(city: string) {
    return await prisma.org.findMany({
      where: {
        city,
      },
    })
  }

  async findByEmail(email: string) {
    return await prisma.org.findFirst({
      where: {
        email,
      },
    })
  }
}
