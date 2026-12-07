import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import { getPrisma } from './lib/prisma.js'
import { chatRouter } from './routes/chat.js'
import { authRouter } from './routes/auth.js'
import { adminRouter } from './routes/admin.js'
import { catalogRouter } from './routes/catalog.js'

export function createApp() {
  const app = express()

  app.use(helmet())
  app.use(cors({ origin: process.env.CLIENT_URL ?? 'http://localhost:5173' }))
  app.use(express.json())
  if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'))
  app.use('/api', rateLimit({ windowMs: 60_000, limit: 120 }))

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })

  app.get('/api/health/db', async (_req, res) => {
    try {
      await getPrisma().$queryRaw`SELECT 1`
      res.json({ status: 'ok' })
    } catch {
      res.status(503).json({ status: 'database unavailable' })
    }
  })

  app.use('/api/chat', chatRouter)
  app.use('/api/auth', authRouter)
  app.use('/api/admin', adminRouter)
  app.use('/api', catalogRouter)

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' })
  })

  app.use((err, _req, res, _next) => {
    console.error(err)
    res.status(500).json({ error: 'Internal server error' })
  })

  return app
}
