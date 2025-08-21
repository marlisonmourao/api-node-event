import { eq } from 'drizzle-orm';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import z from 'zod';
import { db } from '../database/client';
import { courses } from '../database/schema';
import { checkRequestJWT } from '../hooks/check-request-jwt';
import { checkUserRole } from '../hooks/check-role';
import { getAuthenticateUserFromRequest } from '../util/get-authenticate-user-from-request';

export const getCourseByIdRoute: FastifyPluginAsyncZod = async (server) => {

  server.get('/courses/:id', {
    preHandler: [
      checkRequestJWT,
      checkUserRole('student')
    ],
    schema: {
      tags: ['courses'],
      summary: 'Get a course by id',
      params: z.object({
        id: z.uuid()
      }),
      response: {
        200: z.object({
          course: z.object({
            id: z.uuid(),
            title: z.string(),
            description: z.string().nullable()
          })
        }),
        404: z.object({
          message: z.string()
        })
      }
    }
  }, async (request, reply) => {
    const user = getAuthenticateUserFromRequest(request)

    const { id } = request.params
    const result = await db
      .select()
      .from(courses)
      .where(eq(courses.id, id))

    if (result.length > 0) {
      return reply.send({ course: result[0] })
    }

    return reply.status(404).send({ message: 'Course not found' })
  })
}
