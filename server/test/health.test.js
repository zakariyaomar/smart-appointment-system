import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { createApp } from '../src/app.js'

describe('GET /api/health', () => {
  it('returns ok', async () => {
    const res = await request(createApp()).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ status: 'ok' })
  })

  it('reports 503 on /api/health/db when no database is configured', async () => {
    delete process.env.DATABASE_URL
    const res = await request(createApp()).get('/api/health/db')
    expect(res.status).toBe(503)
  })

  it('returns 404 for unknown api routes', async () => {
    const res = await request(createApp()).get('/api/nope')
    expect(res.status).toBe(404)
  })
})
