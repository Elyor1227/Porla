import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom';

const T = {
  rose: "#d64f6e",
  border: "rgba(214,79,110,0.12)",
  cream: "#fdf8f5",
  dark: "#221219",
  muted: "#9a7585",
};

const serif = "'Playfair Display', Georgia, serif";
const sans = "'Plus Jakarta Sans', system-ui, sans-serif";

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const navigate = useNavigate()

  const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name: email.split('@')[0] } }
        })
        if (error) throw error
        alert("Ro'yxatdan o'tdingiz! Emailingizni tasdiqlang.");
        navigate('/dashboard')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', display: 'flex', alignItems: 'center', 
      justifyContent: 'center', background: T.cream, padding: '20px'
    }}>
      <div style={{
        background: 'white', borderRadius: 24, padding: 40,
        maxWidth: 400, width: '100%', boxShadow: '0 20px 60px rgba(214,79,110,0.15)',
        border: `1px solid ${T.border}`
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🌸</div>
          <h1 style={{ fontFamily: serif, fontSize: 32, color: T.dark, marginBottom: 8 }}>
            {isSignUp ? "Ro'yxatdan o'tish" : "Kirish"}
          </h1>
          <p style={{ fontFamily: sans, fontSize: 14, color: T.muted }}>
            {isSignUp ? "Hisob yarating" : "Hisobingizga kiring"}
          </p>
        </div>

        <form onSubmit={handleAuth}>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontFamily: sans, fontSize: 12, color: T.muted, display: 'block', marginBottom: 6 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%', padding: '12px 16px', borderRadius: 12,
                border: `1.5px solid ${T.border}`, fontFamily: sans,
                fontSize: 14, outline: 'none',
              }}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ fontFamily: sans, fontSize: 12, color: T.muted, display: 'block', marginBottom: 6 }}>Parol</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%', padding: '12px 16px', borderRadius: 12,
                border: `1.5px solid ${T.border}`, fontFamily: sans,
                fontSize: 14, outline: 'none',
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', background: 'linear-gradient(135deg,#d64f6e,#e8728a)',
              color: 'white', border: 'none', borderRadius: 50,
              padding: '14px', fontFamily: sans, fontSize: 15, fontWeight: 500,
              cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1,
              marginBottom: 16
            }}
          >
            {loading ? "Yuklanmoqda..." : (isSignUp ? "Ro'yxatdan o'tish" : "Kirish")}
          </button>

          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: sans, fontSize: 13, color: T.rose,
              textDecoration: 'underline', width: '100%'
            }}
          >
            {isSignUp ? "Hisobingiz bormi? Kirish" : "Hisobingiz yo'qmi? Ro'yxatdan o'tish"}
          </button>
        </form>
      </div>
    </div>
  )
}