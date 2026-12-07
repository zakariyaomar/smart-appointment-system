import { describe, it, expect, vi, beforeEach } from 'vitest'
import request from 'supertest'

const prisma = {
  user: { findUnique: vi.fn(), create: vi.fn(), update: vi.fn() },
  service: { findMany: vi.fn() },
  employee: { findMany: vi.fn() },
}
const getUser = vi.fn()

vi.mock('../src/lib/prisma.js', () => ({ getPrisma: () => prisma }))
vi.mock('../src/lib/supabase.js', () => ({ getSupabaseAdmin: () => ({ auth: { getUser } }) }))

const { createApp } = await import('../src/app.js')
const app = createApp()
const auth = { Authorization: 'Bearer token' }

describe('auth', () => {
  beforeEach(() => vi.resetAllMocks())

  it('rejects requests without a token', async () => {
    expect((await request(app).get('/api/auth/me')).status).toBe(401)
  })

  it('rejects invalid tokens', async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: new Error('bad') })
    expect((await request(app).get('/api/auth/me').set(auth)).status).toBe(401)
  })

  it('creates a CUSTOMER profile on first sign-in', async () => {
    getUser.mockResolvedValue({ data: { user: { id: 'a1', email: 'New@Example.com', user_metadata: { name: 'New User' } } } })
    prisma.user.findUnique.mockResolvedValue(null)
    prisma.user.create.mockImplementation(async ({ data }) => ({ id: 'u1', phone: null, role: 'CUSTOMER', ...data }))

    const res = await request(app).get('/api/auth/me').set(auth)
    expect(res.status).toBe(200)
    expect(res.body.user).toMatchObject({ email: 'new@example.com', name: 'New User', role: 'CUSTOMER' })
    expect(prisma.user.create.mock.calls[0][0].data).not.toHaveProperty('role')
  })

  it('does not link an existing profile to an unverified email', async () => {
    getUser.mockResolvedValue({ data: { user: { id: 'a2', email: 'admin@example.com' } } })
    prisma.user.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: 'admin', role: 'ADMIN' })

    const res = await request(app).get('/api/auth/me').set(auth)
    expect(res.status).toBe(403)
    expect(prisma.user.update).not.toHaveBeenCalled()
  })

  it('returns the stored role for existing users', async () => {
    getUser.mockResolvedValue({ data: { user: { id: 'a3', email: 'doc@example.com' } } })
    prisma.user.findUnique.mockResolvedValue({ id: 'u3', email: 'doc@example.com', name: 'Doc', phone: null, role: 'EMPLOYEE' })

    const res = await request(app).get('/api/auth/me').set(auth)
    expect(res.body.user.role).toBe('EMPLOYEE')
  })
})

describe('public catalog', () => {
  beforeEach(() => vi.resetAllMocks())

  it('lists active services without authentication', async () => {
    prisma.service.findMany.mockResolvedValue([{ id: 's1', name: 'General Consultation' }])
    const res = await request(app).get('/api/services')
    expect(res.status).toBe(200)
    expect(res.body.services).toHaveLength(1)
  })

  it('lists doctors with their services', async () => {
    prisma.employee.findMany.mockResolvedValue([
      { id: 'e1', title: 'Dentist', user: { name: 'Dr. Hassan' }, services: [{ service: { id: 's1', name: 'Dental Cleaning' } }] },
    ])
    const res = await request(app).get('/api/doctors')
    expect(res.body.doctors).toEqual([
      { id: 'e1', name: 'Dr. Hassan', title: 'Dentist', services: [{ id: 's1', name: 'Dental Cleaning' }] },
    ])
  })
})
