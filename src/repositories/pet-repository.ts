import { Pet, Prisma } from '@prisma/client'
export interface searchParam {
  name?: string
  age?: number
  size?: number
  environment?: string
  available?: boolean
}

export interface PetRepository {
  create(data: Prisma.PetUncheckedCreateInput): Promise<Pet>
  findManyAvailablePets(orgId: string[]): Promise<Pet[]>
  searchManyPets(search: searchParam, page: number): Promise<Pet[]>
  findById(petId: string): Promise<Pet | null>
}
