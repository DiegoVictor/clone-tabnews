import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

const globalForPostgres = globalThis as typeof globalThis & {
  postgresPool?: Pool
}

const pool =
  globalForPostgres.postgresPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPostgres.postgresPool = pool
}

export async function GET() {
  const client = await pool.connect()

  try {
    const result = await client.query<{
      version: string
      max_connections: string
      opened_connections: string
    }>(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections') AS max_connections,
        COUNT(*)::text AS opened_connections
      FROM pg_stat_activity
    `)

    const status = result.rows[0]

    return Response.json({
      updated_at: new Date().toISOString(),
      database: {
        version: status.version,
        max_connections: Number(status.max_connections),
        opened_connections: Number(status.opened_connections),
      },
    })
  } finally {
    client.release()
  }
}
