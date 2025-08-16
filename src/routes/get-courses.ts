import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import z from 'zod'
import { db } from '../database/client'
import { courses } from '../database/schema'

export const getCoursesRoute: FastifyPluginAsyncZod = async (server) => {

  server.get('/courses', {
    schema: {
      tags: ['courses'],
      summary: 'Get all courses',
      response: {
        200: z.object({
          courses: z.array(z.object({
            id: z.uuid(),
            title: z.string(),
            description: z.string().nullable()
          }))
        })
      }
    }
  }, async (_, reply) => {
  const result = await db.select().from(courses)

  return reply.send({ courses: result })
})
}