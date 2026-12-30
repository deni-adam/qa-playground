import { pgTable, uuid, primaryKey, index } from 'drizzle-orm/pg-core'
import { books } from './books'
import { categories } from './categories'

export const bookCategories = pgTable(
  'book_categories',
  {
    bookId: uuid('book_id')
      .notNull()
      .references(() => books.id, { onDelete: 'cascade' }),
    categoryId: uuid('category_id')
      .notNull()
      .references(() => categories.id, { onDelete: 'cascade' }),
  },
  (table) => [
    primaryKey({ columns: [table.bookId, table.categoryId] }),
    index('book_categories_category_id_idx').on(table.categoryId),
  ],
)
