import { db } from "./client"
import { courses, users } from "./schema"

import { fakerPT_BR as faker } from '@faker-js/faker'
import { enrollments } from "./schema/enrollments"

async function seed() {
  const usersInserted = await db.insert(users).values(
    [
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
    ],
  ).returning()

  const coursesInserted = await db.insert(courses).values(
    [
      { title: faker.lorem.words(5), description: faker.lorem.words(40) },
      { title: faker.lorem.words(5), description: faker.lorem.words(40) },
      { title: faker.lorem.words(5), description: faker.lorem.words(40) },
    ],
  ).returning()

  await db.insert(enrollments).values(
    usersInserted.map((user: { id: string }) => {
      const courseId = faker.helpers.arrayElement(coursesInserted.map((course) => course.id))

      return {
        userId: user.id,
        courseId,
      }
    }),
  )

  console.log('Seed completed')
}

seed()