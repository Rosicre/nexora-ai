import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
})

export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT
        CURRENT_TIMESTAMP AS "currentTime",
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS "maxConnections",
        (
          SELECT COUNT(*)::int
          FROM pg_stat_activity
          WHERE datname = current_database()
            AND backend_type = 'client backend'
        ) AS "openConnections"
    `)

    return Response.json(rows[0], {
      headers: { 'Cache-Control': 'no-store' },
    })
  } catch {
    return Response.json({ error: 'Não foi possível consultar o banco de dados.' }, { status: 503 })
  }
}
