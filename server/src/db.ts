import pg from "pg"

const { Pool } = pg

export const pool = new Pool({
  host: process.env["DB_HOST"] ?? "localhost",
  port: 5432,
  user: process.env["DB_User"] ?? "lumentrace",
  password: process.env["DB_PASSWORD"] ?? "lumentrace",
  database: process.env["DB_NAME"] ?? "lumentrace",
})

export async function insertEvent(
  id: string,
  type: string,
  timestamp: number,
  payload: Record<string, unknown>
): Promise<void> {
  await pool.query(
    `INSERT INTO events (id, type, timestamp, payload)
     VALUES ($1, $2, $3, $4)`,
    [id, type, timestamp, JSON.stringify(payload)]
  )
}
