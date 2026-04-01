import { API_URL } from '../config'
import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

const services = [
  'AI Solutions', 'Cybersecurity', 'Web Development', 'IT Support', 'Other'
]

export default function Contact() {
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '',
    company: '', service_interest: '', message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_URL}/leads/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setSuccess(true)
        setForm({ full_name: '', email: '', phone: '', company: '', service_interest: '', message: '' })
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" style={{
      padding: '6rem 2rem',
      background: 'white'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-block',
            background: '#dcfce7', color: '#15803D',
            borderRadius: '999px', padding: '6px 18px',
            fontSize: '13px', fontWeight: 600, marginBottom: '1rem'
          }}>Get In Touch</div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, color: '#111827', marginBottom: '1rem'
          }}>Start your project today.</h2>
          <p style={{ color: '#6B7280', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Tell us what you need. We respond within 24 hours.
          </p>
        </div>

        {/* Success State */}
        {success ? (
          <div style={{
            background: '#f0fdf4', border: '2px solid #86efac',
            borderRadius: '16px', padding: '3rem', textAlign: 'center'
          }}>
            <CheckCircle size={48} color="#15803D" style={{ marginBottom: '1rem' }} />
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.5rem', fontWeight: 700,
              color: '#111827', marginBottom: '0.5rem'
            }}>Message received.</h3>
            <p style={{ color: '#4B5563' }}>
              The TripleO team will be in touch within 24 hours.
            </p>
          </div>
        ) : (
          <div style={{
            background: '#f9fafb', borderRadius: '20px',
            padding: '2.5rem', boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
          }}>
            {/* Name + Email */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              {[
                { key: 'full_name', label: 'Full Name', placeholder: 'Brian Machayo' },
                { key: 'email', label: 'Email Address', placeholder: 'brian@example.com' }
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>
                    {f.label}
                  </label>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    value={form[f.key as keyof typeof form]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={{
                      width: '100%', padding: '12px 16px',
                      border: '1px solid #e5e7eb', borderRadius: '10px',
                      fontSize: '14px', outline: 'none',
                      background: 'white', boxSizing: 'border-box',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={e => e.target.style.borderColor = '#15803D'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
              ))}
            </div>

            {/* Phone + Company */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              {[
                { key: 'phone', label: 'Phone Number', placeholder: '+254 700 000000' },
                { key: 'company', label: 'Company (Optional)', placeholder: 'Your Company Ltd' }
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>
                    {f.label}
                  </label>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    value={form[f.key as keyof typeof form]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={{
                      width: '100%', padding: '12px 16px',
                      border: '1px solid #e5e7eb', borderRadius: '10px',
                      fontSize: '14px', outline: 'none',
                      background: 'white', boxSizing: 'border-box'
                    }}
                    onFocus={e => e.target.style.borderColor = '#15803D'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
              ))}
            </div>

            {/* Service Interest */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>
                Service Interest
              </label>
              <select
                value={form.service_interest}
                onChange={e => setForm({ ...form, service_interest: e.target.value })}
                style={{
                  width: '100%', padding: '12px 16px',
                  border: '1px solid #e5e7eb', borderRadius: '10px',
                  fontSize: '14px', outline: 'none',
                  background: 'white', cursor: 'pointer'
                }}
                onFocus={e => e.target.style.borderColor = '#15803D'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              >
                <option value="">Select a service...</option>
                {services.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Message */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>
                Project Details
              </label>
              <textarea
                placeholder="Tell us about your project, timeline and budget..."
                rows={4}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                style={{
                  width: '100%', padding: '12px 16px',
                  border: '1px solid #e5e7eb', borderRadius: '10px',
                  fontSize: '14px', outline: 'none', resize: 'vertical',
                  background: 'white', boxSizing: 'border-box', fontFamily: 'inherit'
                }}
                onFocus={e => e.target.style.borderColor = '#15803D'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            {error && (
              <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '1rem' }}>{error}</p>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading || !form.full_name || !form.email}
              style={{
                width: '100%', padding: '14px',
                background: loading ? '#6B7280' : 'linear-gradient(135deg, #15803D, #166534)',
                color: 'white', border: 'none', borderRadius: '10px',
                fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                boxShadow: '0 4px 20px rgba(21,128,61,0.3)',
                transition: 'all 0.2s'
              }}>
              {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}