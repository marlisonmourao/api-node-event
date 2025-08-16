import request from 'supertest'
import { expect, test } from 'vitest'

import { faker } from '@faker-js/faker'
import { server } from '../app'

test('should create a new course', async () => {
  await server.ready()

  const response = await request(server.server)
    .post('/courses')
    .set('Content-Type', 'application/json')
    .send({
      title: faker.lorem.words(5)
    })

  expect(response.status).toBe(201)
  expect(response.body).toEqual({ courseId: expect.any(String) })
}) 