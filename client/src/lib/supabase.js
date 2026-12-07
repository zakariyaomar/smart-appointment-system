import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// The anon key is public by design; the service-role key must never be used in the browser.
export const supabase = url && anonKey ? createClient(url, anonKey) : null
