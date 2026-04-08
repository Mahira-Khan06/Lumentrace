import { Router } from "express"
import { pool } from "../db.js"

const router = Router()

router.get("/", async (req, res) => {
  try {
    const { from, to, type, limit = "500" } = req.query

    const conditions: string[] = []
    const params: unknown[] = []
    let i = 1

    if (from) {
      conditions.push(`timestamp >= $${i++}`)
      params.push(Number(from))
    }
    if (to) {
      conditions.push(`timestamp <= $${i++}`)
      params.push(Number(to))
    }
    if (type) {
      conditions.push(`type = $${i++}`)
      params.push(String(type))
    }

    const where = conditions.length > 0
      ? `WHERE ${conditions.join(" AND ")}`
      : ""

    const query = `
      SELECT id, type, timestamp, payload
      FROM events
      ${where}
      ORDER BY timestamp DESC
      LIMIT $${i}
    `
    params.push(Number(limit))

    const result = await pool.query(query, params)
    res.json({ data: result.rows, count: result.rowCount })
  } catch (err) {
    console.error("[api] events query failed:", err)
    res.status(500).json({ error: "internal server error" })
  }
})

router.get("/metrics", async (_req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*)                                          AS total,
        COUNT(*) FILTER (WHERE type = 'error')           AS errors,
        COUNT(*) FILTER (WHERE type = 'transaction')     AS transactions,
        COUNT(*) FILTER (WHERE type = 'signup')          AS signups,
        COUNT(*) FILTER (WHERE type = 'pageview')        AS pageviews,
        ROUND(
          COUNT(*) FILTER (WHERE type = 'error') * 100.0
          / NULLIF(COUNT(*), 0), 1
        )                                                AS error_rate
      FROM events
      WHERE created_at >= NOW() - INTERVAL '1 hour'
    `)
    res.json({ data: result.rows[0] })
  } catch (err) {
    console.error("[api] metrics query failed:", err)
    res.status(500).json({ error: "internal server error" })
  }
})

router.get("/timeseries", async (req, res) => {
  try {
    const { from, to, bucket = "5000" } = req.query

    const fromMs = from ? Number(from) : Date.now() - 60_000
    const toMs   = to   ? Number(to)   : Date.now()

    const result = await pool.query(`
      SELECT
        floor(timestamp / $1::float) * $1  AS bucket,
        COUNT(*)                           AS count,
        type
      FROM events
      WHERE timestamp >= $2 AND timestamp <= $3
      GROUP BY bucket, type
      ORDER BY bucket ASC
    `, [Number(bucket), fromMs, toMs])

    res.json({ data: result.rows })
  } catch (err) {
    console.error("[api] timeseries query failed:", err)
    res.status(500).json({ error: "internal server error" })
  }
})

export default router