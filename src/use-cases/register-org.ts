import { OrgRepository } from '../repositories/org-repository'
import { Org, roles } from '@prisma/client'
import { hash } from 'bcrypt'
import { InvalidCredentialsError } from './errors/invalid-credentials-error'

interface orgUseCaseRequest {
  email: string
  password: string
  phone: string
  street: string
  number: number
  neighborhood: string
  zip_code: string
  city: string
  roles: roles
}

interface orgUseCaseResponse {
  orgs: Org
}

export class RegisterOrgUseCase {
  constructor(private orgRepository: OrgRepository) {}

  async execute({
    email,
    password,
    phone,
    street,
    number,
    neighborhood,
    zip_code,
    city,
    roles,
  }: orgUseCaseRequest): Promise<orgUseCaseResponse> {
    const verifyOrgsSameEmail = await this.orgRepository.findByEmail(email)

    if (verifyOrgsSameEmail) {
      throw new InvalidCredentialsError()
    }
    const passwordHashed = await hash(password, 6)

    const orgs = await this.orgRepository.create({
      email,
      password: passwordHashed,
      phone,
      street,
      number,
      neighborhood,
      zip_code,
      city,
      roles,
    })

    return { orgs }
  }
}
