import 'dotenv/config'
import { pool } from '../src/db'

async function checkDatabase() {
  try {
    const { rows } = await pool.query(`
      SELECT
        current_database() AS database,
        current_user AS username
    `)

    console.log('Database connection successful')
    console.log(rows)
  } catch (error) {
    console.error('Database connection failed:', error)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

checkDatabase()