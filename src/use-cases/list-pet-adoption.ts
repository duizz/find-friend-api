import { PetRepository } from '../repositories/pet-repository'
import { Pet } from '@prisma/client'
import { PetUnavailableAdoptionError } from './errors/pet-unavailable-adoption-error'
import { OrgRepository } from '../repositories/org-repository'
import { CityNotFoundError } from './errors/city-not-found-error'

interface ListPetAdoptionUseCaseRequest {
  city: string
}

interface ListPetAdoptionUseCaseResponse {
  pet: Pet[]
}

export class ListPetAdoptionUseCase {
  constructor(
    private petRepository: PetRepository,
    private orgRepository: OrgRepository,
  ) {}

  async execute({
    city,
  }: ListPetAdoptionUseCaseRequest): Promise<ListPetAdoptionUseCaseResponse> {
    const orgsInCity = await this.orgRepository.findManyOrgsCity(city)

    if (!orgsInCity) {
      throw new CityNotFoundError()
    }

    const orgs_id = orgsInCity?.map((org) => org.id)

    const pet = await this.petRepository.findManyAvailablePets(orgs_id)

    if (pet.length <= 0) {
      throw new PetUnavailableAdoptionError()
    }

    return { pet }
  }
}
