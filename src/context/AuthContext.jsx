/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { hasSupabase, supabase } from '../lib/supabase'

const AuthContext = createContext(null)
const DEMO_USER_KEY = 'sparta-demo-user'

function getDemoUser() {
  try { return JSON.parse(localStorage.getItem(DEMO_USER_KEY)) } catch { return null }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getDemoUser)
  const [loading, setLoading] = useState(hasSupabase)

  useEffect(() => {
    if (!hasSupabase) return
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setLoading(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null))
    return () => listener.subscription.unsubscribe()
  }, [])

  async function signIn(email, password) {
    if (hasSupabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      return
    }
    if (email === 'aluno@sparta.com' && password === '123456') {
      const demo = { id: 'demo-user', email }
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demo))
      setUser(demo)
      return
    }
    const error = new Error('Invalid login credentials')
    error.code = 'invalid_credentials'
    throw error
  }

  async function signUp(email, password) {
    if (hasSupabase) {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) throw error
      return
    }
    const demo = { id: `demo-${Date.now()}`, email }
    localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demo))
    setUser(demo)
  }

  async function signOut() {
    if (hasSupabase) await supabase.auth.signOut()
    localStorage.removeItem(DEMO_USER_KEY)
    setUser(null)
  }

  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut, isDemo: !hasSupabase }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }
