import request from 'supertest'
import { expect, test } from 'vitest'

import { randomUUID } from 'node:crypto'
import { server } from '../app'
import { makeCourse } from '../test/factores/make-course'
import { makeAuthenticateUser } from '../test/factores/make-user'

test('get course by id', async () => {
  await server.ready()

  const { token, user } = await makeAuthenticateUser('manager')

  console.log(user)

  const titleId = randomUUID()

  const course = await makeCourse(titleId)

  const response = await request(server.server)
    .get(`/courses?search=${titleId}`)
    .set('Authorization', token)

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