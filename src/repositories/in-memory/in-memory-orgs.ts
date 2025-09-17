import { Prisma, Org } from '@prisma/client'
import { randomUUID } from 'node:crypto'
import { OrgRepository } from '../org-repository'
import { hash } from 'bcrypt'

export class InMemoryOrgsRepository implements OrgRepository {
  public orgs: Org[] = []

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
    }
    this.orgs.push(org)

    return org
  }
}
