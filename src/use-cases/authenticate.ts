import { Org } from '@prisma/client'
import { OrgRepository } from 'src/repositories/org-repository'
import { compare } from 'bcrypt'
import { InvalidCredentialsError } from './errors/invalid-credentials-error'

interface AuthenticateOrgUseCaseRequest {
  email: string
  password: string
}

interface AuthenticateOrgUseCaseResponse {
  org: Org
}

export class AuthenticateOrgUseCase {
  constructor(private orgRepository: OrgRepository) {}

  async execute({
    email,
    password,
  }: AuthenticateOrgUseCaseRequest): Promise<AuthenticateOrgUseCaseResponse> {
    const org = await this.orgRepository.findByEmail(email)

    if (!org) {
      throw new InvalidCredentialsError()
    }

    const isPasswordValid = await compare(password, org.password)

    if (!isPasswordValid) {
      throw new InvalidCredentialsError()
    }

    return { org }
  }
}
