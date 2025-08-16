import { pgTable, timestamp, uuid } from 'drizzle-orm/pg-core'
import { courses } from './courses'
import { users } from './users'

export const enrollments = pgTable('enrollments', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  courseId: uuid('course_id').notNull().references(() => courses.id),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})