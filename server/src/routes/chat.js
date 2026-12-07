import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { askAssistant, AiUnavailableError } from '../lib/ai.js'

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().trim().min(1).max(1000) }))
    .min(1)
    .max(20),
})

export const chatRouter = Router()

chatRouter.use(rateLimit({ windowMs: 60_000, limit: 15 }))

chatRouter.post('/', async (req, res) => {
  const parsed = bodySchema.safeParse(req.body)
  if (!parsed.success || parsed.data.messages.at(-1).role !== 'user') {
    return res.status(400).json({ error: 'Invalid chat request' })
  }

  try {
    res.json(await askAssistant(parsed.data.messages))
  } catch (err) {
    if (err instanceof AiUnavailableError) return res.status(503).json({ error: 'Assistant unavailable' })
    throw err
  }
})
