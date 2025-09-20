import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgsRepository } from 'src/repositories/in-memory/in-memory-orgs'
import { AuthenticateOrgUseCase } from './authenticate'
import { InvalidCredentialsError } from './errors/invalid-credentials-error'

describe('Authenticate Org Use Case', () => {
  let orgRepository: InMemoryOrgsRepository
  let sut: AuthenticateOrgUseCase

  beforeEach(() => {
    orgRepository = new InMemoryOrgsRepository()
    sut = new AuthenticateOrgUseCase(orgRepository)
  })

  it('should be able to authenticate org', async () => {
    await orgRepository.create({
      email: 'teste@example.com',
      password: '1234567',
      city: 'city test',
      neighborhood: 'neighbourhood test',
      number: 123,
      phone: '3929392',
      street: 'rua dos alfeneiros',
      zip_code: '2323234',
    })

    const { org } = await sut.execute({
      email: 'teste@example.com',
      password: '1234567',
    })

    expect(org.id).toEqual(expect.any(String))
    expect(org).toEqual(
      expect.objectContaining({
        email: expect.any(String),
        password: expect.any(String),
      }),
    )
  })

  it('should not be able to authenticate org', async () => {
    await orgRepository.create({
      email: 'teste@example.com',
      password: '1234567',
      city: 'city test',
      neighborhood: 'neighbourhood test',
      number: 123,
      phone: '3929392',
      street: 'rua dos alfeneiros',
      zip_code: '2323234',
    })

    await expect(
      sut.execute({
        email: 'testeErrado@example.com',
        password: '1234567',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })
})
