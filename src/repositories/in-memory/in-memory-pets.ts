import { Prisma, Pet } from '@prisma/client'
import { PetRepository } from '../pet-repository'
import { randomUUID } from 'node:crypto'
import { Decimal } from '@prisma/client/runtime/library'

export class InMemoryPetsRepository implements PetRepository {
  public pets: Pet[] = []

  async findManyAvailablePets(orgId: string[]) {
    return this.pets.filter(
      (index) => orgId.includes(index.org_id) && index.available === true,
    )
  }

  async create(data: Prisma.PetUncheckedCreateInput) {
    const pet: Pet = {
      id: randomUUID(),
      name: data.name,
      age: data.age,
      size: new Decimal(data.size.toString()),
      environment: data.environment,
      org_id: data.org_id,
      available: data.available,
    }
    this.pets.push(pet)

    return pet
  }
}
