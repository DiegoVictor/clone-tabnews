import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

const globalForPostgres = globalThis as typeof globalThis & {
  postgresPool?: Pool
}

const connectionString = process.env.DATABASE_URL
const connectionUrlConfig = connectionString
  ? new URL(connectionString)
  : undefined
const connectionStringConfig = connectionString
  ? {
      connectionString,
      ...(!connectionUrlConfig?.searchParams.has('sslmode') &&
      !connectionUrlConfig?.searchParams.has('sslrootcert') &&
      !connectionUrlConfig?.searchParams.has('sslcert') &&
      !connectionUrlConfig?.searchParams.has('sslkey')
        ? { ssl: process.env.POSTGRES_SSL === 'true' }
        : {}),
    }
  : {
      host: process.env.POSTGRES_HOST,
      port: process.env.POSTGRES_PORT
        ? Number(process.env.POSTGRES_PORT)
        : undefined,
      database: process.env.POSTGRES_DB,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      ssl:
        process.env.POSTGRES_SSL === 'false'
          ? false
          : process.env.NODE_ENV === 'production' ||
              process.env.POSTGRES_SSL === 'true'
            ? true
            : undefined,
    }

const pool = globalForPostgres.postgresPool ?? new Pool(connectionStringConfig)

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
