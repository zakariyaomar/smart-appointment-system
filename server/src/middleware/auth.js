import { getPrisma } from '../lib/prisma.js'
import { getSupabaseAdmin } from '../lib/supabase.js'

const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, phone: u.phone, role: u.role })

// Finds the profile row for a Supabase user, creating a CUSTOMER profile on first sign-in.
// Roles come only from the database, never from the client.
async function resolveProfile(authUser) {
  const prisma = getPrisma()

  const existing = await prisma.user.findUnique({ where: { authId: authUser.id } })
  if (existing) return existing

  const email = authUser.email?.toLowerCase()
  if (!email) return null

  const sameEmail = await prisma.user.findUnique({ where: { email } })
  if (sameEmail) {
    // Only link a pre-created profile (e.g. an admin or doctor) when the email is verified
    if (!authUser.email_confirmed_at) return null
    return prisma.user.update({ where: { id: sameEmail.id }, data: { authId: authUser.id } })
  }

  try {
    return await prisma.user.create({
      data: { authId: authUser.id, email, name: authUser.user_metadata?.name?.trim() || email.split('@')[0] },
    })
  } catch (err) {
    if (err.code === 'P2002') return prisma.user.findUnique({ where: { authId: authUser.id } })
    throw err
  }
}

export async function requireAuth(req, res, next) {
  const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1]
  if (!token) return res.status(401).json({ error: 'Authentication required' })

  let authUser
  try {
    const { data, error } = await getSupabaseAdmin().auth.getUser(token)
    if (error || !data.user) return res.status(401).json({ error: 'Invalid or expired session' })
    authUser = data.user
  } catch {
    return res.status(503).json({ error: 'Authentication unavailable' })
  }

  const profile = await resolveProfile(authUser)
  if (!profile) return res.status(403).json({ error: 'Please confirm your email address to continue' })

  req.user = publicUser(profile)
  next()
}

export const requireRole =
  (...roles) =>
  (req, res, next) =>
    roles.includes(req.user?.role) ? next() : res.status(403).json({ error: 'Forbidden' })
