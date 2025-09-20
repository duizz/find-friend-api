import { PrismaPetsRepository } from 'src/repositories/prisma/prisma-pets-repository'
import { RegisterPetUseCase } from '../register-pet'

export function makeRegisterPets() {
  const petRepository = new PrismaPetsRepository()
  const registerPetUseCase = new RegisterPetUseCase(petRepository)
  return registerPetUseCase
}
