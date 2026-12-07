import { useCallback, useEffect, useState } from 'react'

// Empty in development (the Vite proxy handles /api). In production set VITE_API_URL to the backend address.
export const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '')

export async function apiFetch(path, { token, method = 'GET', body } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error ?? `Request failed (${res.status})`)
  return data
}

// Pass a token for protected routes. `reload` refetches after a change.
export function useApi(path, token) {
  const [state, setState] = useState({ data: null, error: null })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let active = true
    apiFetch(path, { token })
      .then((data) => active && setState({ data, error: null }))
      .catch((err) => active && setState({ data: null, error: err.message }))
    return () => {
      active = false
    }
  }, [path, token, version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])
  return { ...state, loading: !state.data && !state.error, reload }
}
