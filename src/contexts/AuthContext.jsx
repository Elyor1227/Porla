import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single()
      
      if (error) {
        // log expected 'no rows' separately
        console.warn('[Auth] fetchProfile error:', error)
        if (error.code !== 'PGRST116') {
          throw error
        }
      }
      console.log('[Auth] profile fetched', data)
      setProfile(data)
    } catch (error) {
      console.error('Error fetching profile:', error)
      setProfile(null)
    }
  }

  // AuthContext.jsx ichida

const signOut = async () => {
  console.log('[Auth] signOut called')
  setLoading(true)
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  } catch (err) {
    console.error('[Auth] signOut error', err)
  } finally {
    console.log('[Auth] signOut finally, setting loading false')
    setLoading(false)
  }
}

// loading o‘zgarishini kuzatish
useEffect(() => {
  console.log('[Auth] loading changed:', loading)
}, [loading])

  useEffect(() => {
    console.log('[Auth] initializing auth listener')
    const getInitialSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        console.log('[Auth] initial session', session)
        if (session?.user) {
          setUser(session.user)
          await fetchProfile(session.user.id)
        }
      } catch (err) {
        console.error('[Auth] getInitialSession error', err)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    const authListener = supabase.auth.onAuthStateChange(async (event, session) => {
      try {
        console.log('[Auth] onAuthStateChange', event, session)
        if (session?.user) {
          setUser(session.user)
          await fetchProfile(session.user.id)
        } else {
          setUser(null)
          setProfile(null)
        }
      } catch (err) {
        console.error('[Auth] onAuthStateChange handler error', err)
      } finally {
        setLoading(false)
      }
    })

    const subscription = authListener?.data?.subscription

    // Fallback: ensure we clear loading after 6s to avoid permanent loader (avoid stale closure by not checking `loading`)
    const timeout = setTimeout(() => {
      console.warn('[Auth] fallback: clearing loading after timeout to avoid hang')
      setLoading(false)
    }, 6000)

    return () => {
      clearTimeout(timeout)
      subscription?.unsubscribe()
    }
  }, [])

  const value = {
    user,
    profile,
    loading,
    signOut,
    isPremium: profile?.is_premium || false,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}