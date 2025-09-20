import { PrismaPetsRepository } from 'src/repositories/prisma/prisma-pets-repository'
import { GetPetUseCase } from '../get-pet'

export function makeGetPet() {
  const repository = new PrismaPetsRepository()
  const sut = new GetPetUseCase(repository)
  return sut
}
