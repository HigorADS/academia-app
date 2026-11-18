import { createClient } from '@supabase/supabase-js'

// São credenciais públicas próprias para uso no navegador; o controle de acesso é feito pelo RLS.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://sdqcpniruiwzjadbnagz.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_9U_SNvlNogkpNlQC9NfusA_aHrCXkEK'

export const hasSupabase = Boolean(supabaseUrl && supabaseAnonKey)
export const supabase = hasSupabase ? createClient(supabaseUrl, supabaseAnonKey) : null
