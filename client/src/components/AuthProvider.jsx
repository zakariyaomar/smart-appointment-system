import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from '../lib/auth'
import { apiFetch } from '../lib/api'
import { supabase } from '../lib/supabase'

const signedOut = { user: null, token: null, loading: false }

export default function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, token: null, loading: Boolean(supabase) })

  // Loads the role-bearing profile from the API; throws if the API rejects the session
  const loadProfile = useCallback(async (session) => {
    const { user } = await apiFetch('/api/auth/me', { token: session.access_token })
    setState({ user, token: session.access_token, loading: false })
    return user
  }, [])

  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) return setState(signedOut)
      loadProfile(session).catch(() => setState(signedOut))
    })
    return () => data.subscription.unsubscribe()
  }, [loadProfile])

  const value = useMemo(() => {
    const requireClient = () => {
      if (!supabase) throw new Error('Sign-in is not configured yet. Add the Supabase keys to client/.env.')
    }

    return {
      ...state,
      async signIn(email, password) {
        requireClient()
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw new Error(error.message)
        return loadProfile(data.session)
      },
      async signUp(name, email, password) {
        requireClient()
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } })
        if (error) throw new Error(error.message)
        // No session means Supabase is waiting for the user to confirm their email
        return data.session ? { user: await loadProfile(data.session) } : { needsConfirmation: true }
      },
      async signOut() {
        await supabase?.auth.signOut()
        setState(signedOut)
      },
      async updateProfile(body) {
        const { user } = await apiFetch('/api/auth/me', { method: 'PATCH', token: state.token, body })
        setState((s) => ({ ...s, user }))
      },
    }
  }, [state, loadProfile])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
