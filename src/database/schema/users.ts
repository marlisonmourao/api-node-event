import { pgEnum, pgTable, text, uuid } from 'drizzle-orm/pg-core'

export const usersRole = pgEnum('user_role', [
  'student',
  'manager'
])

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  role: usersRole().notNull().default('student')
})