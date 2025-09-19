import { InMemoryPetsRepository } from 'src/repositories/in-memory/in-memory-pets'
import { beforeEach, describe, expect, it } from 'vitest'
import { FindPetDetailsUseCase } from './find-pet-details'
import { PetNotFoundError } from './errors/pet-not-found-error'

describe('Find Pet Details Use Case', () => {
  let petRepository: InMemoryPetsRepository
  let sut: FindPetDetailsUseCase

  beforeEach(() => {
    petRepository = new InMemoryPetsRepository()
    sut = new FindPetDetailsUseCase(petRepository)
  })

  it('should be able to list a unique pet', async () => {
    await petRepository.create({
      id: 'pet-01',
      name: 'amorinha',
      environment: 'casa',
      age: 9,
      available: true,
      size: 1.23,
      org_id: 'org-01',
    })

    const { pet } = await sut.execute({
      petId: 'pet-01',
    })

    expect(pet).toEqual(
      expect.objectContaining({
        name: 'amorinha',
      }),
    )
  })

  it('should not be able to list a pet', async () => {
    await expect(
      sut.execute({
        petId: 'pet-02',
      }),
    ).rejects.toBeInstanceOf(PetNotFoundError)
  })
})
