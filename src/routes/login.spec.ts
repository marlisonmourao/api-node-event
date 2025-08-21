import request from 'supertest'
import { expect, test } from 'vitest'

import { server } from '../app'
import { makeUser } from '../test/factores/make-user'

test('should login', async () => {
  await server.ready()

  const { user, passwordBeforeHash } = await makeUser()

  const response = await request(server.server)
    .post('/sessions')
    .set('Content-Type', 'application/json')
    .send({
      email: user.email,
      password: passwordBeforeHash
    })

  expect(response.status).toBe(200)
  expect(response.body).toEqual({ token: expect.any(String) })
}) 