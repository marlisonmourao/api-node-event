import { FastifyRequest } from "fastify";

export function getAuthenticateUserFromRequest(request: FastifyRequest) {
  const user = request.user

  if (!user) {
    throw new Error('user not found')
  }

  return user
}