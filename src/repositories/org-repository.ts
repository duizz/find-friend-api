import { Org, Prisma } from '@prisma/client'

export interface OrgRepository {
  create(data: Prisma.OrgCreateInput): Promise<Org>
  findManyCity(city: string): Promise<Org[] | null>
  findByEmail(email: string): Promise<Org | null>
}
