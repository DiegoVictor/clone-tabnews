import { describe, expect, it } from 'vitest'

const baseUrl = 'http://localhost:3000'

describe('GET /api/v1/status', () => {
  it('retorna o horário e as informações do banco real', async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`)
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body.updated_at).toMatch(/Z$/)
    expect(new Date(body.updated_at).toString()).not.toBe('Invalid Date')
    expect(body.database.version).toMatch(/^19\./)
    expect(body.database.max_connections).toBeGreaterThan(0)
    expect(body.database.opened_connections).toBeGreaterThan(0)
  })
})
