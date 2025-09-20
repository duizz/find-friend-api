import { InMemoryPetsRepository } from 'src/repositories/in-memory/in-memory-pets'
import { beforeEach, describe, expect, it } from 'vitest'
import { SearchPetUseCase } from './search-pet-attributes'
import { MissingAttributesError } from './errors/missing-attributes-error'

describe('Search Pet Attribute Use Case', () => {
  let petRepository: InMemoryPetsRepository
  let sut: SearchPetUseCase

  beforeEach(() => {
    petRepository = new InMemoryPetsRepository()
    sut = new SearchPetUseCase(petRepository)
  })

  it('should be able to search a pet attribute', async () => {
    await petRepository.create({
      name: 'amorinha',
      environment: 'casa',
      age: 9,
      available: true,
      size: '1.23',
      org_id: 'org-01',
    })
    await petRepository.create({
      name: 'amorinha 2',
      environment: 'casa',
      age: 10,
      available: true,
      size: '1.23',
      org_id: 'org-01',
    })

    const { pet } = await sut.execute({
      search: {
        size: '1.23',
      },
      page: 1,
    })

    expect(pet).toHaveLength(2)
    expect(pet).toEqual([
      expect.objectContaining({
        size: '1.23',
      }),
      expect.objectContaining({
        size: '1.23',
      }),
    ])
  })

  it('should not be able to search a pet attribute', async () => {
    await petRepository.create({
      name: 'amorinha 2',
      environment: 'casa',
      age: 10,
      available: true,
      size: '1.23',
      org_id: 'org-01',
    })

    await expect(
      sut.execute({
        search: {
          name: 'luke skywalker',
        },
        page: 1,
      }),
    ).rejects.toBeInstanceOf(MissingAttributesError)
  })
})
