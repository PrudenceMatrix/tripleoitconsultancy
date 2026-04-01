import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, CheckCircle, ArrowLeft, Mail, Phone, MapPin, Clock } from 'lucide-react'
import { API_URL } from '../config'

const services = [
  'AI Solutions — WhatsApp Bot',
  'AI Solutions — Automation System',
  'AI Solutions — Custom AI Agent',
  'Cybersecurity — Penetration Testing',
  'Cybersecurity — Security Audit',
  'Cybersecurity — Managed Security',
  'Web Development — Business Website',
  'Web Development — Web Application',
  'Web Development — Enterprise System',
  'IT Support — Basic Plan',
  'IT Support — Business Plan',
  'IT Support — Enterprise Plan',
  'General Consultation',
  'Other'
]

const budgets = [
  'Under KES 10,000',
  'KES 10,000 — 50,000',
  'KES 50,000 — 150,000',
  'KES 150,000 — 500,000',
  'Over KES 500,000',
  'Prefer not to say'
]

const timelines = [
  'ASAP (1-2 weeks)',
  'Short term (1 month)',
  'Medium term (2-3 months)',
  'Long term (3-6 months)',
  'Flexible'
]

export default function ContactPage() {
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '',
    company: '', service_interest: '', message: '',
    budget: '', timeline: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.full_name || !form.email || !form.service_interest) {
      setError('Please fill in name, email and service interest.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_URL}/leads/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          service_interest: form.service_interest,
          message: `Budget: ${form.budget} | Timeline: ${form.timeline} | ${form.message}`
        })
      })
      if (res.ok) setSuccess(true)
      else setError('Something went wrong. Please try again.')
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '13px 16px',
    border: '1px solid #e5e7eb', borderRadius: '10px',
    fontSize: '14px', outline: 'none',
    background: 'white', boxSizing: 'border-box' as const,
    fontFamily: 'inherit', transition: 'border-color 0.2s'
  }

  return (
    <div style={{ minHeight: '100vh', background: '#060d06' }}>

      {/* Header */}
      <div style={{
        background: 'rgba(6,13,6,0.95)',
        borderBottom: '1px solid rgba(21,128,61,0.2)',
        padding: '1.5rem 2rem',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Link to="/" style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          textDecoration: 'none', color: '#86efac',
          fontSize: '14px', fontWeight: 500
        }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #15803D, #166534)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: '14px', color: 'white',
            fontFamily: 'Playfair Display, serif'
          }}>O³</div>
          <span style={{ color: 'white', fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>
            TripleO IT Consultancy
          </span>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' }}>

          {/* Left — Info */}
          <div>
            <div style={{
              display: 'inline-block',
              background: 'rgba(21,128,61,0.1)',
              border: '1px solid rgba(21,128,61,0.3)',
              color: '#86efac', borderRadius: '999px',
              padding: '5px 16px', fontSize: '12px',
              fontWeight: 600, marginBottom: '1.5rem',
              letterSpacing: '0.08em'
            }}>GET IN TOUCH</div>

            <h1 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 800, color: 'white',
              lineHeight: 1.1, marginBottom: '1.5rem'
            }}>
              Let's build something extraordinary.
            </h1>

            <p style={{
              color: '#6b8f6b', fontSize: '15px',
              lineHeight: 1.8, marginBottom: '3rem'
            }}>
              Tell us about your project and we'll get back to you 
              within 24 hours with a tailored proposal.
            </p>

            {/* Contact Details */}
            {[
              { icon: <Mail size={18} />, label: 'Email', value: 'hello@tripleotech.co.ke' },
              { icon: <Phone size={18} />, label: 'WhatsApp', value: '+254 796 393 902' },
              { icon: <MapPin size={18} />, label: 'Location', value: 'Nairobi, Kenya' },
              { icon: <Clock size={18} />, label: 'Response Time', value: 'Within 24 hours' },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                marginBottom: '1.25rem', padding: '1rem',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(21,128,61,0.15)',
                borderRadius: '12px'
              }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'rgba(21,128,61,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#15803D', flexShrink: 0
                }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: '11px', color: '#4a7c59', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '14px', color: '#86efac', fontWeight: 500 }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}

            {/* Team */}
            <div style={{
              marginTop: '2rem', padding: '1.5rem',
              background: 'rgba(21,128,61,0.05)',
              border: '1px solid rgba(21,128,61,0.15)',
              borderRadius: '16px'
            }}>
              <div style={{ fontSize: '12px', color: '#4a7c59', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Your Team
              </div>
              {[
                { initial: 'B', name: 'Brian Ongatia', role: 'CEO & AI Engineer', color: '#15803D' },
                { initial: 'J', name: 'Jeremiah Obed', role: 'Co-Founder & Backend', color: '#0284c7' },
                { initial: 'V', name: 'Vincent Otieno', role: 'Co-Founder & Frontend', color: '#7c3aed' },
              ].map(p => (
                <div key={p.name} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  marginBottom: '10px'
                }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px',
                    background: `${p.color}22`,
                    border: `1px solid ${p.color}44`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 800, color: p.color, fontSize: '14px',
                    fontFamily: 'Playfair Display, serif'
                  }}>{p.initial}</div>
                  <div>
                    <div style={{ fontSize: '13px', color: 'white', fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: '11px', color: '#4a7c59' }}>{p.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {success ? (
              <div style={{
                background: 'rgba(21,128,61,0.05)',
                border: '2px solid rgba(21,128,61,0.3)',
                borderRadius: '20px', padding: '4rem',
                textAlign: 'center'
              }}>
                <CheckCircle size={56} color="#15803D" style={{ marginBottom: '1.5rem' }} />
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '2rem', fontWeight: 700,
                  color: 'white', marginBottom: '1rem'
                }}>Message Received.</h3>
                <p style={{ color: '#6b8f6b', lineHeight: 1.7, marginBottom: '2rem' }}>
                  The TripleO team will review your request and 
                  get back to you within 24 hours with a tailored proposal.
                </p>
                <Link to="/" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'linear-gradient(135deg, #15803D, #166534)',
                  color: 'white', padding: '12px 24px', borderRadius: '10px',
                  fontSize: '14px', fontWeight: 600, textDecoration: 'none'
                }}>
                  <ArrowLeft size={16} /> Back to Homepage
                </Link>
              </div>
            ) : (
              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(21,128,61,0.15)',
                borderRadius: '20px', padding: '2.5rem'
              }}>
                <h2 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.5rem', fontWeight: 700,
                  color: 'white', marginBottom: '2rem'
                }}>Project Inquiry Form</h2>

                {/* Name + Email */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Full Name *
                    </label>
                    <input type="text" placeholder="Brian Machayo"
                      value={form.full_name}
                      onChange={e => setForm({ ...form, full_name: e.target.value })}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#15803D'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Email Address *
                    </label>
                    <input type="email" placeholder="brian@company.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#15803D'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                </div>

                {/* Phone + Company */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Phone / WhatsApp
                    </label>
                    <input type="text" placeholder="+254 700 000000"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#15803D'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Company
                    </label>
                    <input type="text" placeholder="Your Company Ltd"
                      value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = '#15803D'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                </div>

                {/* Service */}
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Service Required *
                  </label>
                  <select value={form.service_interest}
                    onChange={e => setForm({ ...form, service_interest: e.target.value })}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={e => e.target.style.borderColor = '#15803D'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}>
                    <option value="">Select a service...</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Budget + Timeline */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Budget Range
                    </label>
                    <select value={form.budget}
                      onChange={e => setForm({ ...form, budget: e.target.value })}
                      style={{ ...inputStyle, cursor: 'pointer' }}
                      onFocus={e => e.target.style.borderColor = '#15803D'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}>
                      <option value="">Select budget...</option>
                      {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Timeline
                    </label>
                    <select value={form.timeline}
                      onChange={e => setForm({ ...form, timeline: e.target.value })}
                      style={{ ...inputStyle, cursor: 'pointer' }}
                      onFocus={e => e.target.style.borderColor = '#15803D'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}>
                      <option value="">Select timeline...</option>
                      {timelines.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#4a7c59', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Project Details
                  </label>
                  <textarea
                    placeholder="Describe your project, goals, challenges and any specific requirements..."
                    rows={5} value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = '#15803D'}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                </div>

                {error && (
                  <div style={{
                    background: '#fef2f2', border: '1px solid #fca5a5',
                    borderRadius: '8px', padding: '10px 14px',
                    color: '#dc2626', fontSize: '13px', marginBottom: '1rem'
                  }}>{error}</div>
                )}

                <button onClick={handleSubmit} disabled={loading} style={{
                  width: '100%', padding: '16px',
                  background: loading ? '#6B7280' : 'linear-gradient(135deg, #15803D, #166534)',
                  color: 'white', border: 'none', borderRadius: '12px',
                  fontSize: '15px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: '0 0 30px rgba(21,128,61,0.3)',
                  letterSpacing: '0.02em'
                }}>
                  {loading ? 'Sending...' : <><Send size={16} /> Send Project Inquiry</>}
                </button>

                <p style={{ textAlign: 'center', fontSize: '12px', color: '#4a7c59', marginTop: '1rem' }}>
                  We respond within 24 hours. Your information is kept confidential.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}