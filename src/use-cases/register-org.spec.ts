import { InMemoryOrgsRepository } from '../repositories/in-memory/in-memory-orgs'
import { describe, beforeEach, it, expect } from 'vitest'
import { RegisterOrgUseCase } from './register-org'
import { InvalidCredentialsError } from './errors/invalid-credentials-error'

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
      roles: 'ADMIN',
    })

    expect(orgs.id).toEqual(expect.any(String))
  })

  it('should not be able to register org with same email', async () => {
    const email = 'teste@example.com'

    await sut.execute({
      email,
      password: '1234567',
      city: 'city test',
      neighborhood: 'neighbourhood test',
      number: 123,
      phone: '3929392',
      street: 'rua dos alfeneiros',
      zip_code: '2323234',
      roles: 'ADMIN',
    })

    await expect(() =>
      sut.execute({
        email,
        password: '1234567',
        city: 'city test',
        neighborhood: 'neighbourhood test',
        number: 123,
        phone: '3929392',
        street: 'rua dos alfeneiros',
        zip_code: '2323234',
        roles: 'ADMIN',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })
})
