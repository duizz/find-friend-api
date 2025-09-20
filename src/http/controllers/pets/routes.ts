import { FastifyInstance } from 'fastify'
import { register } from './register'
import { profile } from './profile'
import { attributes } from './attributes'
import { adoption } from './adoption'
import { verifyJwt } from 'src/middlewares/verify-jwt'
import { verifyUserRoles } from 'src/middlewares/verify-user-roles'

export async function petsRoutes(app: FastifyInstance) {
  app.addHook('onRequest', verifyJwt)

  app.post('/pets', { onRequest: [verifyUserRoles('ADMIN')] }, register)
  app.get('/pets/:id', profile)
  app.get(
    '/pets/attributes/',
    { onRequest: [verifyUserRoles('ADMIN')] },
    attributes,
  )
  app.post('/pets/adoption', adoption)
}
