import { PrismaOrgsRepository } from 'src/repositories/prisma/prisma-orgs-repository'
import { AuthenticateOrgUseCase } from '../authenticate'

export function makeAuthenticateOrg() {
  const repository = new PrismaOrgsRepository()
  const authenticateOrg = new AuthenticateOrgUseCase(repository)

  return authenticateOrg
}
