import { FastifyInstance } from 'fastify'
import { register } from './register'
import { profile } from './profile'
import { attributes } from './attributes'
import { adoption } from './adoption'

export async function petsRoutes(app: FastifyInstance) {
  app.post('/pets', register)
  app.get('/pets/:id', profile)
  app.get('/pets/attributes/', attributes)
  app.post('/pets/adoption', adoption)
}
