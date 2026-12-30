import 'dotenv/config'
import { db, pool } from '../src/db'
import {
  books,
  authors,
  categories,
  bookAuthors,
  bookCategories,
} from '../src/db/schema'
import { seedAuthors } from './seed-data/authors'
import { seedCategories } from './seed-data/categories'
import { seedBooks } from './seed-data/books'
import { seedBookAuthors } from './seed-data/book-authors'
import { seedBookCategories } from './seed-data/book-categories'

async function seedDatabase() {
  try {
    await db.transaction(async (tx) => {
      await tx
        .insert(authors)
        .values(seedAuthors)
        .onConflictDoNothing({ target: authors.id })
      await tx
        .insert(categories)
        .values(seedCategories)
        .onConflictDoNothing({ target: categories.id })
      await tx
        .insert(books)
        .values(seedBooks)
        .onConflictDoNothing({ target: books.id })
      await tx.insert(bookAuthors).values(seedBookAuthors).onConflictDoNothing()

      await tx
        .insert(bookCategories)
        .values(seedBookCategories)
        .onConflictDoNothing()
    })

    console.log('Database seeding completed successfully')
  } catch (error) {
    console.error('Database seeding failed:', error)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

seedDatabase()
