import 'dotenv/config'
import { getPrisma } from '../src/lib/prisma.js'

const email = process.argv[2]?.trim().toLowerCase()
const role = (process.argv[3] ?? 'ADMIN').toUpperCase()

if (!email || !['ADMIN', 'EMPLOYEE', 'CUSTOMER'].includes(role)) {
  console.error('Usage: node prisma/set-role.js <email> [ADMIN|EMPLOYEE|CUSTOMER]')
  process.exit(1)
}

const prisma = getPrisma()

try {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    console.error(`No profile found for ${email}. Sign up and log in on the website once, then run this again.`)
    process.exitCode = 1
  } else {
    await prisma.user.update({ where: { id: user.id }, data: { role } })
    console.log(`${email} is now ${role}. Log out and back in on the website.`)
  }
} finally {
  await prisma.$disconnect()
}
