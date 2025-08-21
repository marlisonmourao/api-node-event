import { FastifyReply, FastifyRequest } from "fastify";
import { getAuthenticateUserFromRequest } from "../util/get-authenticate-user-from-request";

export function checkUserRole(role: 'student' | 'manager') {
  return async function (request: FastifyRequest, reply: FastifyReply) {
    const user = getAuthenticateUserFromRequest(request)

    if (user.role !== role) {
      return reply.status(401).send()
    }
  }
}