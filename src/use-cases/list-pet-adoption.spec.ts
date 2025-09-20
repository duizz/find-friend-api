import { InMemoryPetsRepository } from '../repositories/in-memory/in-memory-pets'
import { ListPetAdoptionUseCase } from './list-pet-adoption'
import { expect, it, beforeEach, describe } from 'vitest'
import { OrgRepository } from '../repositories/org-repository'
import { InMemoryOrgsRepository } from '../repositories/in-memory/in-memory-orgs'
import { PetUnavailableAdoptionError } from './errors/pet-unavailable-adoption-error'

let petsRepository: InMemoryPetsRepository
let orgsRepository: OrgRepository
let sut: ListPetAdoptionUseCase

describe('Available Pets Adoption', () => {
  beforeEach(() => {
    petsRepository = new InMemoryPetsRepository()
    orgsRepository = new InMemoryOrgsRepository()
    sut = new ListPetAdoptionUseCase(petsRepository, orgsRepository)
  })

  it('should be able to list available pets', async () => {
    const org = await orgsRepository.create({
      email: 'teste@example.com',
      password: '1234567',
      city: 'Uberlandia',
      neighborhood: 'neighbourhood test',
      number: 123,
      phone: '3929392',
      street: 'rua dos alfeneiros',
      zip_code: '2323234',
    })

    await petsRepository.create({
      name: 'amorinha',
      age: 9,
      environment: 'casa',
      size: '12.3',
      org_id: org.id,
      available: true,
    })

    await petsRepository.create({
      name: 'amorinha',
      age: 9,
      environment: 'casa',
      size: '12.3',
      org_id: org.id,
      available: true,
    })

    await petsRepository.create({
      name: 'amorinha 2 ',
      age: 9,
      environment: 'casa',
      size: '12.3',
      org_id: org.id,
      available: false,
    })

    const { pet } = await sut.execute({
      city: 'Uberlandia',
    })

    expect(pet).toEqual([
      expect.objectContaining({ name: 'amorinha' }),
      expect.objectContaining({ name: 'amorinha' }),
    ])
  })

  it('should not be able to list available pets', async () => {
    const org = await orgsRepository.create({
      email: 'teste@example.com',
      password: '1234567',
      city: 'Uberlandia',
      neighborhood: 'neighbourhood test',
      number: 123,
      phone: '3929392',
      street: 'rua dos alfeneiros',
      zip_code: '2323234',
    })

    await petsRepository.create({
      name: 'amorinha 2 ',
      age: 9,
      environment: 'casa',
      size: '12.3',
      org_id: org.id,
      available: false,
    })

    await expect(
      sut.execute({
        city: 'Uberlandia',
      }),
    ).rejects.toBeInstanceOf(PetUnavailableAdoptionError)
  })
})
