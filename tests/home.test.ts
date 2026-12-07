import { describe, expect, it } from 'vitest'

const baseUrl = process.env.BASE_URL || 'http://localhost:3000'

describe('rotas públicas', () => {
  it('retorna a home com status 200 e o texto de construção', async () => {
    const response = await fetch(`${baseUrl}/`)
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(body).toContain('Em Construção')
  })

  it('retorna 404 para uma rota inexistente', async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`)

    expect(response.status).toBe(404)
  })
})
