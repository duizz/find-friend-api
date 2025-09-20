import { PetRepository } from '../repositories/pet-repository'
import { Pet } from '@prisma/client'

interface registerPetUseCaseRequest {
  name: string
  age: number
  size: number
  environment: string
  org_id: string
  available: boolean
}

interface registerPetUseCaseResponse {
  pet: Pet
}

export class RegisterPetUseCase {
  constructor(private petRepository: PetRepository) {}

  async execute({
    name,
    age,
    size,
    environment,
    org_id,
    available,
  }: registerPetUseCaseRequest): Promise<registerPetUseCaseResponse> {
    const pet = await this.petRepository.create({
      name,
      age,
      size,
      environment,
      org_id,
      available,
    })

    return { pet }
  }
}
