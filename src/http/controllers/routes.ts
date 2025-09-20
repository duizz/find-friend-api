import { FastifyInstance } from 'fastify'
import { petsRoutes } from './pets/routes'
import { orgsRoutes } from './orgs/routes'

export async function generalRoutes(app: FastifyInstance) {
  app.register(petsRoutes)
  app.register(orgsRoutes)
}
