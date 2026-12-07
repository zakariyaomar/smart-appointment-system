import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

let client

// Created lazily so the app and tests can load without a database configured.
export function getPrisma() {
  if (!client) {
    const connectionString = process.env.DATABASE_URL ?? process.env.DIRECT_URL
    if (!connectionString) throw new Error('DATABASE_URL is not set')
    client = new PrismaClient({ adapter: new PrismaPg({ connectionString }) })
  }
  return client
}
