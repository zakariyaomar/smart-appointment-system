import { Router } from 'express'
import { z } from 'zod'
import { getPrisma } from '../lib/prisma.js'
import { requireAuth, requireRole } from '../middleware/auth.js'

export const adminRouter = Router()

adminRouter.use(requireAuth, requireRole('ADMIN'))

const serviceSchema = z.object({
  name: z.string().trim().min(1).max(80),
  description: z.string().trim().max(300).nullable().optional(),
  durationMinutes: z.number().int().min(5).max(480),
  priceCents: z.number().int().min(0).max(10_000_000),
  depositCents: z.number().int().min(0).max(10_000_000),
  active: z.boolean().optional(),
})

const invalidDeposit = (s) => s.depositCents !== undefined && s.priceCents !== undefined && s.depositCents > s.priceCents

adminRouter.get('/employees', async (_req, res) => {
  const employees = await getPrisma().employee.findMany({
    orderBy: { user: { name: 'asc' } },
    select: {
      id: true,
      title: true,
      active: true,
      user: { select: { name: true, email: true, phone: true } },
      services: { select: { service: { select: { id: true, name: true } } } },
      _count: { select: { appointments: true } },
    },
  })
  res.json({
    employees: employees.map((e) => ({
      id: e.id,
      name: e.user.name,
      email: e.user.email,
      phone: e.user.phone,
      title: e.title,
      active: e.active,
      services: e.services.map((s) => s.service),
      appointmentCount: e._count.appointments,
    })),
  })
})

adminRouter.get('/services', async (_req, res) => {
  const services = await getPrisma().service.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { appointments: true } } },
  })
  res.json({ services })
})

adminRouter.post('/services', async (req, res) => {
  const parsed = serviceSchema.safeParse(req.body)
  if (!parsed.success || invalidDeposit(parsed.data)) return res.status(400).json({ error: 'Invalid service data' })
  const service = await getPrisma().service.create({ data: parsed.data })
  res.status(201).json({ service })
})

adminRouter.patch('/services/:id', async (req, res) => {
  const parsed = serviceSchema.partial().safeParse(req.body)
  if (!parsed.success || invalidDeposit(parsed.data)) return res.status(400).json({ error: 'Invalid service data' })

  const { priceCents, depositCents } = parsed.data
  const priceGuard = priceCents !== undefined && depositCents === undefined
  const depositGuard = depositCents !== undefined && priceCents === undefined

  try {
    const service = await getPrisma().service.update({
      where: {
        id: req.params.id,
        ...(priceGuard && { depositCents: { lte: priceCents } }),
        ...(depositGuard && { priceCents: { gte: depositCents } }),
      },
      data: parsed.data,
    })
    res.json({ service })
  } catch (err) {
    if (err.code === 'P2025') {
      if ((priceGuard || depositGuard) && await getPrisma().service.findUnique({ where: { id: req.params.id }, select: { id: true } })) {
        return res.status(400).json({ error: 'Deposit cannot exceed the service price' })
      }
      return res.status(404).json({ error: 'Service not found' })
    }
    throw err
  }
})

adminRouter.get('/customers', async (_req, res) => {
  const customers = await getPrisma().user.findMany({
    where: { role: 'CUSTOMER' },
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, email: true, phone: true, createdAt: true, _count: { select: { appointments: true } } },
  })
  res.json({
    customers: customers.map(({ _count, ...c }) => ({ ...c, appointmentCount: _count.appointments })),
  })
})
