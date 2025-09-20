import { PrismaOrgsRepository } from 'src/repositories/prisma/prisma-orgs-repository'
import { RegisterOrgUseCase } from '../register-org'

export function makeRegisterOrg() {
  const registerRepository = new PrismaOrgsRepository()
  const registerOrgUseCase = new RegisterOrgUseCase(registerRepository)

  return registerOrgUseCase
}
