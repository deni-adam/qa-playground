import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not configured')
}

export const pool = new Pool({
  connectionString: databaseUrl,
  connectionTimeoutMillis: 5000,
})

export const db = drizzle(pool)
