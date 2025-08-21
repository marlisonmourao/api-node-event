import { and, asc, eq, ilike, sql, SQL } from "drizzle-orm"
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import z from "zod"
import { db } from "../database/client"
import { courses } from "../database/schema"
import { enrollments } from "../database/schema/enrollments"
import { checkRequestJWT } from "../hooks/check-request-jwt"
import { checkUserRole } from "../hooks/check-role"

export const getCoursesRoute: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/courses",
    {
      preHandler: [
        checkRequestJWT,
        checkUserRole('manager')
      ],
      schema: {
        tags: ["courses"],
        summary: "Get all courses",
        querystring: z.object({
          search: z.string().optional(),
          orderBy: z.enum(["title", "description"]).default("title"),
          page: z.coerce.number().optional().default(1),
        }),
        response: {
          200: z.object({
            courses: z.array(
              z.object({
                id: z.uuid(),
                title: z.string(),
                description: z.string().nullable(),
                enrollments: z.number(),
              })
            ),
            total: z.number(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { search, orderBy, page } = request.query

      const conditions: SQL[] | undefined = []

      if (search) {
        conditions.push(ilike(courses.title, `%${search}%`))
      }

      const [result, total] = await Promise.all([
        db
          .select({
            id: courses.id,
            title: courses.title,
            description: courses.description,
            enrollments: sql<number>`CAST(COALESCE(COUNT(${enrollments.id}), 0) AS INTEGER)`
          })
          .from(courses)
          .leftJoin(enrollments, eq(courses.id, enrollments.courseId))
          .orderBy(asc(courses[orderBy]))
          .limit(10)
          .offset((page - 1) * 10)
          .where(and(...conditions))
          .groupBy(courses.id, courses.title, courses.description),

        db.$count(
          courses,
          and(...conditions)
        ),
      ])

      const coursesWithNumberEnrollments = result.map(course => ({
        ...course,
        enrollments: Number(course.enrollments)
      }))

      return reply.send({ courses: coursesWithNumberEnrollments, total })
    }
  )
}
