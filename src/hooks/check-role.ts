import { FastifyReply, FastifyRequest } from "fastify";
import { getAuthenticateUserFromRequest } from "../util/get-authenticate-user-from-request";

type JWTPayload = {
  sub: string
  role: "student" | "manager"
}

export async function checkUserRole(request: FastifyRequest, reply: FastifyReply) {
  const user = getAuthenticateUserFromRequest(request)

  if (user.role !== 'manager') {
    return reply.status(401).send()
  }
}