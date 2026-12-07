import { Router } from 'express'
import { getPrisma } from '../lib/prisma.js'

export const catalogRouter = Router()

catalogRouter.get('/services', async (_req, res) => {
  const services = await getPrisma().service.findMany({
    where: { active: true },
    orderBy: { name: 'asc' },
    select: { id: true, name: true, description: true, durationMinutes: true, priceCents: true, depositCents: true },
  })
  res.json({ services })
})

catalogRouter.get('/doctors', async (_req, res) => {
  const employees = await getPrisma().employee.findMany({
    where: { active: true },
    orderBy: { user: { name: 'asc' } },
    select: {
      id: true,
      title: true,
      user: { select: { name: true } },
      services: { select: { service: { select: { id: true, name: true } } } },
    },
  })
  res.json({
    doctors: employees.map((e) => ({
      id: e.id,
      name: e.user.name,
      title: e.title,
      services: e.services.map((s) => s.service),
    })),
  })
})
