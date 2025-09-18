import { InMemoryPetsRepository } from '../repositories/in-memory/in-memory-pets'
import { describe, beforeEach, it, expect } from 'vitest'
import { RegisterPetUseCase } from './register-pet'

describe('Register Pet Use Case', () => {
  let inMememoryPetRepository: InMemoryPetsRepository
  let sut: RegisterPetUseCase

  beforeEach(() => {
    inMememoryPetRepository = new InMemoryPetsRepository()
    sut = new RegisterPetUseCase(inMememoryPetRepository)
  })

  it('should be register a pet', async () => {
    const { pet } = await sut.execute({
      name: 'amorinha',
      age: 9,
      environment: 'casa',
      size: 12.3,
      org_id: 'org-01',
      available: true,
    })

    expect(pet.id).toEqual(expect.any(String))
  })
})
