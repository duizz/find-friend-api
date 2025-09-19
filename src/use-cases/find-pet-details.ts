import { Pet } from '@prisma/client'
import { PetRepository } from 'src/repositories/pet-repository'
import { PetNotFoundError } from './errors/pet-not-found-error'

interface FindPetDetailsUseCaseRequest {
  petId: string
}

interface FindPetDetailsUseCaseResponse {
  pet: Pet
}

export class FindPetDetailsUseCase {
  constructor(private petRepository: PetRepository) {}

  async execute({
    petId,
  }: FindPetDetailsUseCaseRequest): Promise<FindPetDetailsUseCaseResponse> {
    const pet = await this.petRepository.findById(petId)

    if (!pet) {
      throw new PetNotFoundError()
    }

    return { pet }
  }
}
