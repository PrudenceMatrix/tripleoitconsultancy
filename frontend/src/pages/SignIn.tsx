import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_URL } from '../config'

export default function SignIn() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          username: form.email,
          password: form.password
        })
      })
      const data = await res.json()
      if (res.ok) {
        localStorage.setItem('token', data.access_token)
        navigate('/dashboard')
      } else {
        setError(data.detail || 'Invalid credentials')
      }
    } catch {
      setError('Network error. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #F0FDF4, #dcfce7)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '2rem'
    }}>
      <div style={{
        background: 'white', borderRadius: '20px',
        padding: '3rem', width: '100%', maxWidth: '420px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.1)'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '52px', height: '52px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #15803D, #166534)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1rem',
            boxShadow: '0 4px 14px rgba(21,128,61,0.35)'
          }}>
            <span style={{ color: 'white', fontWeight: 800, fontSize: '20px' }}>O³</span>
          </div>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '1.8rem', fontWeight: 700,
            color: '#111827', marginBottom: '4px'
          }}>Welcome back</h1>
          <p style={{ color: '#6B7280', fontSize: '14px' }}>
            Sign in to your TripleO portal
          </p>
        </div>

        {/* Form */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{
            fontSize: '13px', fontWeight: 600,
            color: '#374151', display: 'block', marginBottom: '6px'
          }}>Email Address</label>
          <input
            type="email"
            placeholder="brian@tripleotech.co.ke"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={{
              width: '100%', padding: '12px 16px',
              border: '1px solid #e5e7eb', borderRadius: '10px',
              fontSize: '14px', outline: 'none',
              boxSizing: 'border-box'
            }}
            onFocus={e => e.target.style.borderColor = '#15803D'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            fontSize: '13px', fontWeight: 600,
            color: '#374151', display: 'block', marginBottom: '6px'
          }}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={{
              width: '100%', padding: '12px 16px',
              border: '1px solid #e5e7eb', borderRadius: '10px',
              fontSize: '14px', outline: 'none',
              boxSizing: 'border-box'
            }}
            onFocus={e => e.target.style.borderColor = '#15803D'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
          />
        </div>

        {error && (
          <div style={{
            background: '#fef2f2', border: '1px solid #fca5a5',
            borderRadius: '8px', padding: '10px 14px',
            color: '#dc2626', fontSize: '13px', marginBottom: '1rem'
          }}>{error}</div>
        )}

        <button
          onClick={handleLogin}
          disabled={loading || !form.email || !form.password}
          style={{
            width: '100%', padding: '14px',
            background: loading ? '#6B7280' : 'linear-gradient(135deg, #15803D, #166534)',
            color: 'white', border: 'none', borderRadius: '10px',
            fontSize: '15px', fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 20px rgba(21,128,61,0.3)',
            marginBottom: '1.5rem'
          }}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <p style={{ textAlign: 'center', fontSize: '13px', color: '#6B7280' }}>
          Need access?{' '}
          <a href="#contact" style={{ color: '#15803D', fontWeight: 600, textDecoration: 'none' }}
            onClick={() => navigate('/')}>
            Contact TripleO
          </a>
        </p>

        <div style={{
          marginTop: '1.5rem', paddingTop: '1.5rem',
          borderTop: '1px solid #f3f4f6', textAlign: 'center'
        }}>
          <Link to="/" style={{
            color: '#6B7280', fontSize: '13px', textDecoration: 'none'
          }}>← Back to homepage</Link>
        </div>
      </div>
    </div>
  )
}