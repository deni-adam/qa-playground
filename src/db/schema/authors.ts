import { pgTable, uuid, varchar } from 'drizzle-orm/pg-core'

export const authors = pgTable('authors', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
})
