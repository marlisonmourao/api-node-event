import { eq } from 'drizzle-orm'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { db } from '../database/client'
import { users } from '../database/schema'

import { verify } from 'argon2'

import jwt from 'jsonwebtoken'

export const loginRoute: FastifyPluginAsyncZod = async (server) => {

  server.post('/sessions', {
    schema: {
      tags: ['login'],
      summary: 'Login',
      body: z.object({
        email: z.string({ error: 'Email is required' }),
        password: z.string({ error: 'Password is required' })
      }),
      response: {
        200: z.object({ token: z.string() }),
        401: z.object({ message: z.string() })
      }
    }
  }, async (request, reply) => {
    const { email, password } = request.body

    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))

    if (result.length === 0) {
      return reply.status(401).send({ message: 'Invalid credentials' })
    }

    const user = result[0]

    const doesPasswordMatch = await verify(user.password, password)

    if (!doesPasswordMatch) {
      return reply.status(401).send({ message: 'Invalid credentials' })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not set')
    }

    const token = jwt.sign({
      sub: user.id,
      role: user.role
    },

      process.env.JWT_SECRET
    )

    return reply.status(200).send({ token })
  })
}