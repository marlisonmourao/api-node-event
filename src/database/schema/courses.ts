import { pgTable, text, uuid } from "drizzle-orm/pg-core";

export const courses = pgTable('courses', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull().unique(),
  description: text('description'),
})