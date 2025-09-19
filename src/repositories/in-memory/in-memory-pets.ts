import { Prisma, Pet } from '@prisma/client'
import { PetRepository, searchParam } from '../pet-repository'
import { randomUUID } from 'node:crypto'
import { Decimal } from '@prisma/client/runtime/library'

export class InMemoryPetsRepository implements PetRepository {
  public pets: Pet[] = []

  async findManyAvailablePets(orgId: string[]) {
    return this.pets.filter(
      (index) => orgId.includes(index.org_id) && index.available === true,
    )
  }

  async findById(petId: string) {
    const pet = this.pets.find((index) => index.id === petId)

    if (!pet) {
      return null
    }

    return pet
  }

  async searchManyPets(search: searchParam, page: number) {
    const searchAttribute = this.pets
      .filter((pet) =>
        Object.entries(search).every(([key, value]) => {
          return pet[key as keyof typeof pet] === value
        }),
      )
      .slice((page - 1) * 10, page * 10)

    return searchAttribute
  }

  async create(data: Prisma.PetUncheckedCreateInput) {
    const pet: Pet = {
      id: data.id ?? randomUUID(),
      name: data.name,
      age: data.age,
      size: new Decimal(data.size).toNumber(),
      environment: data.environment,
      org_id: data.org_id,
      available: data.available,
    }
    this.pets.push(pet)

    return pet
  }
}
