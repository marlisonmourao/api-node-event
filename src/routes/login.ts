import { eq } from 'drizzle-orm'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { db } from '../database/client'
import { users } from '../database/schema'

import { verify } from 'argon2'

export const loginRoute: FastifyPluginAsyncZod = async (server) => {

  server.post('/sessions', {
    schema: {
      tags: ['login'],
      summary: 'Login',
      body: z.object({
        email: z.string({ error: 'Email is required' }),
        password: z.string({ error: 'Password is required' })
      }),
      // response: {
      //   201: z.object({
      //     courseId: z.string()
      //   })
      // }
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

    return reply.status(200).send({ message: 'ok' })
  })
}