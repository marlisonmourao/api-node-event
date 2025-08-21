import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { db } from '../database/client'
import { courses } from '../database/schema'
import { checkRequestJWT } from '../hooks/check-request-jwt'
import { checkUserRole } from '../hooks/check-role'

export const createCourseRoute: FastifyPluginAsyncZod = async (server) => {

  server.post('/courses', {
    preHandler: [
      checkRequestJWT,
      checkUserRole('manager')
    ],
    schema: {
      tags: ['courses'],
      summary: 'Create a new course',
      body: z.object({
        title: z.string({ error: 'Title is required' }),
        description: z.string().optional()
      }),
      response: {
        201: z.object({
          courseId: z.string()
        })
      }
    }
  }, async (request, reply) => {
    const { title, description } = request.body

    const result = await db
      .insert(courses)
      .values({ title, description })
      .returning()

    return reply.status(201).send({ courseId: result[0].id })
  })
}