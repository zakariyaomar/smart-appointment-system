import { describe, it, expect, vi, beforeEach } from 'vitest'
import request from 'supertest'

const prisma = {
  user: { findUnique: vi.fn(), findMany: vi.fn() },
  service: { findMany: vi.fn(), findUnique: vi.fn(), create: vi.fn(), update: vi.fn() },
  employee: { findMany: vi.fn() },
}
const getUser = vi.fn()

vi.mock('../src/lib/prisma.js', () => ({ getPrisma: () => prisma }))
vi.mock('../src/lib/supabase.js', () => ({ getSupabaseAdmin: () => ({ auth: { getUser } }) }))

const { createApp } = await import('../src/app.js')
const app = createApp()
const auth = { Authorization: 'Bearer token' }

const signInAs = (role) => {
  getUser.mockResolvedValue({ data: { user: { id: 'a1', email: 'x@example.com' } } })
  prisma.user.findUnique.mockResolvedValue({ id: 'u1', email: 'x@example.com', name: 'X', phone: null, role })
}

const service = { name: 'Checkup', durationMinutes: 30, priceCents: 5000, depositCents: 1000 }

describe('admin routes', () => {
  beforeEach(() => vi.resetAllMocks())

  it('requires authentication', async () => {
    expect((await request(app).get('/api/admin/customers')).status).toBe(401)
  })

  it('forbids non-admin roles', async () => {
    signInAs('CUSTOMER')
    expect((await request(app).get('/api/admin/customers').set(auth)).status).toBe(403)
    signInAs('EMPLOYEE')
    expect((await request(app).post('/api/admin/services').set(auth).send(service)).status).toBe(403)
    expect(prisma.service.create).not.toHaveBeenCalled()
  })

  it('lets admins list customers with booking counts', async () => {
    signInAs('ADMIN')
    prisma.user.findMany.mockResolvedValue([{ id: 'c1', name: 'C', email: 'c@x.com', phone: null, createdAt: 'now', _count: { appointments: 2 } }])
    const res = await request(app).get('/api/admin/customers').set(auth)
    expect(res.status).toBe(200)
    expect(res.body.customers[0]).toMatchObject({ id: 'c1', appointmentCount: 2 })
  })

  it('creates a service and rejects a deposit above the price', async () => {
    signInAs('ADMIN')
    prisma.service.create.mockImplementation(async ({ data }) => ({ id: 's1', ...data }))
    expect((await request(app).post('/api/admin/services').set(auth).send(service)).status).toBe(201)
    const bad = await request(app).post('/api/admin/services').set(auth).send({ ...service, depositCents: 9000 })
    expect(bad.status).toBe(400)
  })

  it('returns 404 when updating an unknown service', async () => {
    signInAs('ADMIN')
    prisma.service.update.mockRejectedValue(Object.assign(new Error('missing'), { code: 'P2025' }))
    expect((await request(app).patch('/api/admin/services/nope').set(auth).send({ active: false })).status).toBe(404)
  })

  it.each([
    [{ priceCents: 500 }, { depositCents: { lte: 500 } }],
    [{ depositCents: 6000 }, { priceCents: { gte: 6000 } }],
  ])('rejects a partial price update that violates the stored value', async (body, guard) => {
    signInAs('ADMIN')
    prisma.service.update.mockRejectedValue(Object.assign(new Error('condition not met'), { code: 'P2025' }))
    prisma.service.findUnique.mockResolvedValue({ id: 's1' })

    const res = await request(app).patch('/api/admin/services/s1').set(auth).send(body)
    expect(res.status).toBe(400)
    expect(prisma.service.update).toHaveBeenCalledWith({ where: { id: 's1', ...guard }, data: body })
  })

  it('returns 404 for a guarded update of a missing service', async () => {
    signInAs('ADMIN')
    prisma.service.update.mockRejectedValue(Object.assign(new Error('missing'), { code: 'P2025' }))
    prisma.service.findUnique.mockResolvedValue(null)
    expect((await request(app).patch('/api/admin/services/nope').set(auth).send({ priceCents: 500 })).status).toBe(404)
  })

  it('allows valid partial price updates', async () => {
    signInAs('ADMIN')
    prisma.service.update.mockResolvedValue({ id: 's1', priceCents: 5000, depositCents: 1000 })
    const res = await request(app).patch('/api/admin/services/s1').set(auth).send({ depositCents: 1000 })
    expect(res.status).toBe(200)
    expect(res.body.service.depositCents).toBe(1000)
    expect(prisma.service.update).toHaveBeenCalledWith({
      where: { id: 's1', priceCents: { gte: 1000 } },
      data: { depositCents: 1000 },
    })
  })
})
