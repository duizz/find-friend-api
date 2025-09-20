import { PrismaPetsRepository } from 'src/repositories/prisma/prisma-pets-repository'
import { ListPetAdoptionUseCase } from '../list-pet-adoption'
import { PrismaOrgsRepository } from 'src/repositories/prisma/prisma-orgs-repository'

export function makeListPetAdoption() {
  const petRepository = new PrismaPetsRepository()
  const orgRepository = new PrismaOrgsRepository()
  const sut = new ListPetAdoptionUseCase(petRepository, orgRepository)
  return sut
}
