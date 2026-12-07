import { createServer } from 'node:http'
import { Server } from 'socket.io'
import { env } from './config/env.js'
import { createApp } from './app.js'

const httpServer = createServer(createApp())

export const io = new Server(httpServer, {
  cors: { origin: env.CLIENT_URL },
})

httpServer.listen(env.PORT, () => {
  console.log(`API listening on http://localhost:${env.PORT}`)
})
