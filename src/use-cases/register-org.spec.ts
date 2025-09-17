import { InMemoryOrgsRepository } from '../repositories/in-memory/in-memory-orgs'
import { describe, beforeEach, it, expect } from 'vitest'
import { RegisterOrgUseCase } from './register-org'

let inMemoryOrg: InMemoryOrgsRepository
let sut: RegisterOrgUseCase

describe('Register Org Use Case', () => {
  beforeEach(() => {
    inMemoryOrg = new InMemoryOrgsRepository()
    sut = new RegisterOrgUseCase(inMemoryOrg)
  })

  it('should be able to register org', async () => {
    const { orgs } = await sut.execute({
      email: 'teste@example.com',
      password: '1234567',
      city: 'city test',
      neighborhood: 'neighbourhood test',
      number: 123,
      phone: '3929392',
      street: 'rua dos alfeneiros',
      zip_code: '2323234',
    })

    expect(orgs.id).toEqual(expect.any(String))
  })
})
