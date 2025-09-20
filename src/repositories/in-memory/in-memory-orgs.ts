import { Prisma, Org } from '@prisma/client'
import { randomUUID } from 'node:crypto'
import { OrgRepository } from '../org-repository'
import { hash } from 'bcrypt'

export class InMemoryOrgsRepository implements OrgRepository {
  public orgs: Org[] = []

  async findManyCity(city: string) {
    return this.orgs.filter((orgs) => orgs.city === city)
  }

  async findByEmail(email: string) {
    const orgs = this.orgs.find((index) => index.email === email)

    if (!orgs) {
      return null
    }

    return orgs
  }

  async create(data: Prisma.OrgCreateInput) {
    const org: Org = {
      id: randomUUID(),
      email: data.email,
      password: await hash(data.password, 6),
      city: data.city,
      neighborhood: data.neighborhood,
      number: data.number,
      phone: data.phone,
      street: data.street,
      zip_code: data.zip_code,
      roles: 'USER',
    }
    this.orgs.push(org)

    return org
  }
}
