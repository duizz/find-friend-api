import { Pet } from '@prisma/client'
import { PetRepository, searchParam } from 'src/repositories/pet-repository'
import { MissingAttributesError } from './errors/missing-attributes-error'

interface SearchPetUseCaseRequest {
  search: searchParam
  page: number
}

interface SearchPetUseCaseResponse {
  pet: Pet[]
}

export class SearchPetUseCase {
  constructor(private petRepository: PetRepository) {}

  async execute({
    search,
    page,
  }: SearchPetUseCaseRequest): Promise<SearchPetUseCaseResponse> {
    const pet = await this.petRepository.searchManyPets(search, page)

    if (pet.length <= 0) {
      throw new MissingAttributesError()
    }

    return { pet }
  }
}
