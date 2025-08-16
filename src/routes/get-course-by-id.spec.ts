import request from 'supertest'
import { expect, test } from 'vitest'

import { randomUUID } from 'node:crypto'
import { server } from '../app'
import { makeCourse } from '../test/factores/make-course'

test('get course by id', async () => {
  await server.ready()

  const course = await makeCourse()

  const response = await request(server.server)
    .get(`/courses/${course.id}`)
    .set('Content-Type', 'application/json')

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

  const id = randomUUID()

  const response = await request(server.server)
    .get(`/courses/${id}`)
    .set('Content-Type', 'application/json')

  expect(response.status).toBe(404)
  expect(response.body).toEqual({ message: 'Course not found' })
})