import { sql } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  varchar,
  text,
  numeric,
  integer,
  date,
  boolean,
  timestamp,
  check,
} from 'drizzle-orm/pg-core'

export const books = pgTable(
  'books',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    description: text('description'),
    isbn: varchar('isbn', { length: 13 }).unique(),
    price: numeric('price', { precision: 10, scale: 2 }).notNull(),
    discountPercent: integer('discount_percent').notNull().default(0),
    defaultStock: integer('default_stock').notNull().default(0),
    coverUrl: text('cover_url').notNull(),
    language: varchar('language', { length: 10 }),
    pageCount: integer('page_count'),
    publicationDate: date('publication_date'),
    isBestseller: boolean('is_bestseller').notNull().default(false),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    check('books_price_check', sql`${table.price} >= 0`),
    check(
      'books_discount_percent_check',
      sql`${table.discountPercent} BETWEEN 0 AND 100`,
    ),
    check('books_default_stock_check', sql`${table.defaultStock} >= 0`),
    check('books_page_count_check', sql`${table.pageCount} > 0`),
  ],
)
