import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { homePathFor, useAuth } from '../../lib/auth'

const field = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500'

// Shared form for /login and /signup
export default function AuthForm({ mode }) {
  const isSignup = mode === 'signup'
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (isSignup && form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    setBusy(true)
    try {
      const result = isSignup
        ? await signUp(form.name.trim(), form.email.trim(), form.password)
        : { user: await signIn(form.email.trim(), form.password) }

      if (result.needsConfirmation) {
        setNotice('Account created. Check your email to confirm your address, then log in.')
        return
      }
      const { role } = result.user
      // Customers return to where they came from, or Home; staff go to their own dashboard
      navigate(location.state?.from ?? (role === 'CUSTOMER' ? '/' : homePathFor(role)), { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-14">
      <form onSubmit={submit} className="space-y-4 rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">{isSignup ? 'Create your account' : 'Welcome back'}</h1>
        <p className="text-sm text-slate-500">
          {isSignup ? 'Sign up to book consultations with our doctors.' : 'Log in to manage your appointments.'}
        </p>

        {isSignup && <input required placeholder="Full name" value={form.name} onChange={set('name')} className={field} />}
        <input required type="email" placeholder="Email" value={form.email} onChange={set('email')} className={field} />
        <input required type="password" placeholder="Password" value={form.password} onChange={set('password')} className={field} />

        {error && <p className="text-sm text-red-600">{error}</p>}
        {notice && <p className="text-sm text-emerald-600">{notice}</p>}

        <button disabled={busy} className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
          {busy ? 'Please wait…' : isSignup ? 'Sign Up' : 'Login'}
        </button>

        <p className="text-center text-sm text-slate-500">
          {isSignup ? 'Already have an account? ' : "Don't have an account? "}
          <Link to={isSignup ? '/login' : '/signup'} className="font-semibold text-blue-600">
            {isSignup ? 'Login' : 'Sign Up'}
          </Link>
        </p>
      </form>
    </section>
  )
}
