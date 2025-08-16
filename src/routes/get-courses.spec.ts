import request from 'supertest'
import { expect, test } from 'vitest'

import { randomUUID } from 'node:crypto'
import { server } from '../app'
import { makeCourse } from '../test/factores/make-course'

test('get course by id', async () => {
  await server.ready()

  const titleId = randomUUID()

  const course = await makeCourse(titleId)

  const response = await request(server.server)
    .get(`/courses?search=${titleId}`)
    .set('Content-Type', 'application/json')

  expect(response.status).toBe(200)
  expect(response.body).toEqual({
    courses: expect.arrayContaining([
      expect.objectContaining({
        id: course.id,
        title: course.title,
        description: course.description,
        enrollments: expect.any(Number)
      })
    ]),
    total: expect.any(Number)
  })
}) 