import { FastifyReply, FastifyRequest } from 'fastify'

export function verifyUserRoles(rolesToVerify: 'ADMIN' | 'USER') {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const { role } = request.user
    if (role !== rolesToVerify) {
      reply.status(401).send({ message: 'Unauthorized' })
    }
  }
}
