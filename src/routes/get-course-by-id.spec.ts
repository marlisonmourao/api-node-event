import request from 'supertest'
import { expect, test } from 'vitest'

import { randomUUID } from 'node:crypto'
import { server } from '../app'
import { makeCourse } from '../test/factores/make-course'
import { makeAuthenticateUser } from '../test/factores/make-user'

test('get course by id', async () => {
  await server.ready()

  const course = await makeCourse()
  const { token } = await makeAuthenticateUser('student')

  const response = await request(server.server)
    .get(`/courses/${course.id}`)
    .set('Authorization', token)

  expect(response.status).toBe(200)
  expect(response.body).toEqual({
    course: {
      id: expect.any(String),
      title: expect.any(String),
      description: expect.any(String)
    }
  })
})

test('should return 404 if course not found', async () => {
  await server.ready()
  const { token } = await makeAuthenticateUser('student')

  const id = randomUUID()

  const response = await request(server.server)
    .get(`/courses/${id}`)
    .set('Authorization', token)

  expect(response.status).toBe(404)
  expect(response.body).toEqual({ message: 'Course not found' })
})