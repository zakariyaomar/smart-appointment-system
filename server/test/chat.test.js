import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import request from 'supertest'
import { createApp } from '../src/app.js'

const body = { messages: [{ role: 'user', content: 'I have a headache' }] }
const keys = ['OPENAI_API_KEY', 'ANTHROPIC_API_KEY', 'AI_PROVIDER']

const openaiOk = { ok: true, json: async () => ({ choices: [{ message: { content: 'from openai' } }] }) }
const anthropicOk = { ok: true, json: async () => ({ content: [{ type: 'text', text: 'from anthropic' }] }) }

describe('POST /api/chat', () => {
  beforeEach(() => {
    keys.forEach((k) => delete process.env[k])
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('rejects invalid bodies', async () => {
    const res = await request(createApp()).post('/api/chat').send({ messages: [{ role: 'assistant', content: 'hi' }] })
    expect(res.status).toBe(400)
  })

  it('returns 503 when no provider is configured', async () => {
    const res = await request(createApp()).post('/api/chat').send(body)
    expect(res.status).toBe(503)
  })

  it('answers with OpenAI when configured', async () => {
    process.env.OPENAI_API_KEY = 'test'
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(openaiOk))
    const res = await request(createApp()).post('/api/chat').send(body)
    expect(res.body).toEqual({ reply: 'from openai', provider: 'openai' })
  })

  it('falls back to Anthropic when OpenAI fails', async () => {
    process.env.OPENAI_API_KEY = 'test'
    process.env.ANTHROPIC_API_KEY = 'test'
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce({ ok: false, status: 500 }).mockResolvedValueOnce(anthropicOk))
    const res = await request(createApp()).post('/api/chat').send(body)
    expect(res.body).toEqual({ reply: 'from anthropic', provider: 'anthropic' })
  })
})
