import request from 'supertest'
import { expect, test } from 'vitest'

import { faker } from '@faker-js/faker'
import { server } from '../app'
import { makeAuthenticateUser } from '../test/factores/make-user'

test('should create a new course', async () => {
  await server.ready()

  const { token } = await makeAuthenticateUser('manager')

  const response = await request(server.server)
    .post('/courses')
    .set('Content-Type', 'application/json')
    .set('Authorization', token)
    .send({
      title: faker.lorem.words(5)
    })

  expect(response.status).toBe(201)
  expect(response.body).toEqual({ courseId: expect.any(String) })
}) 