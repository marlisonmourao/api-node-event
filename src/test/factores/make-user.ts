import { faker } from '@faker-js/faker'
import { hash } from 'argon2'
import { randomUUID } from 'node:crypto'
import { db } from '../../database/client'
import { users } from '../../database/schema'

export async function makeUser(name?: string, email?: string, password?: string) {
  const passwordBeforeHash = randomUUID()

  const result = await db.insert(users).values({
    name: name ?? faker.person.fullName(),
    email: email ?? faker.internet.email(),
    password: password ?? await hash(passwordBeforeHash)
  }).returning()

  return {
    user: result[0],
    passwordBeforeHash
  }
}