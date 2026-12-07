import { Router } from 'express'
import { z } from 'zod'
import { getPrisma } from '../lib/prisma.js'
import { requireAuth } from '../middleware/auth.js'

const updateSchema = z.object({
  name: z.string().trim().min(1).max(80),
  phone: z.string().trim().max(30).nullable().optional(),
})

export const authRouter = Router()

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user })
})

authRouter.patch('/me', requireAuth, async (req, res) => {
  const parsed = updateSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid profile data' })

  const { name, phone } = parsed.data
  const user = await getPrisma().user.update({
    where: { id: req.user.id },
    data: { name, ...(phone !== undefined && { phone: phone || null }) },
  })
  res.json({ user: { id: user.id, email: user.email, name: user.name, phone: user.phone, role: user.role } })
})
