import { PrismaPetsRepository } from 'src/repositories/prisma/prisma-pets-repository'
import { SearchPetUseCase } from '../search-pet-attributes'

export function makePetAttributes() {
  const repository = new PrismaPetsRepository()
  const sut = new SearchPetUseCase(repository)
  return sut
}
