import React from 'react'
import { API_URL } from '../config'
import { useEffect, useState } from 'react'
import { Brain, Shield, Code2, Wifi, ArrowRight } from 'lucide-react'

const iconMap: Record<string, React.ReactElement> = {
  'AI': <Brain size={28} />,
  'Security': <Shield size={28} />,
  'Development': <Code2 size={28} />,
  'Support': <Wifi size={28} />,
}

const colorMap: Record<string, string> = {
  'AI': '#15803D',
  'Security': '#dc2626',
  'Development': '#0284c7',
  'Support': '#7c3aed',
}

const bgMap: Record<string, string> = {
  'AI': '#f0fdf4',
  'Security': '#fef2f2',
  'Development': '#eff6ff',
  'Support': '#f5f3ff',
}

interface Service {
  id: number
  title: string
  slug: string
  description: string
  category: string
  is_featured: boolean
  starting_price: number
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([])

  useEffect(() => {
    fetch(`${API_URL}/services/`)
      .then(r => r.json())
      .then(setServices)
      .catch(() => console.error('Failed to load services'))
  }, [])

  return (
    <section id="services" style={{
      padding: '6rem 2rem',
      background: 'white',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-block',
            background: '#dcfce7', color: '#15803D',
            borderRadius: '999px', padding: '6px 18px',
            fontSize: '13px', fontWeight: 600,
            marginBottom: '1rem'
          }}>What We Do</div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, color: '#111827',
            marginBottom: '1rem'
          }}>
            Enterprise-grade solutions.<br />Built for Africa.
          </h2>
          <p style={{
            color: '#6B7280', fontSize: '1.1rem',
            maxWidth: '550px', margin: '0 auto', lineHeight: 1.7
          }}>
            Every service is delivered with precision, accountability 
            and a deep understanding of the African business landscape.
          </p>
        </div>

        {/* Featured — AI Solutions */}
        {services.filter(s => s.is_featured && s.category === 'AI').map(s => (
          <div key={s.id} style={{
            background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
            border: '2px solid #86efac',
            borderRadius: '20px', padding: '3rem',
            marginBottom: '2rem',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '2rem', alignItems: 'center'
          }}>
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: '#15803D', color: 'white',
                borderRadius: '8px', padding: '6px 14px',
                fontSize: '12px', fontWeight: 700,
                marginBottom: '1rem', letterSpacing: '0.05em'
              }}>
                ⭐ PRIMARY SERVICE
              </div>
              <div style={{ color: '#15803D', marginBottom: '0.5rem' }}>
                <Brain size={36} />
              </div>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '2rem', fontWeight: 700,
                color: '#111827', marginBottom: '1rem'
              }}>{s.title}</h3>
              <p style={{
                color: '#4B5563', fontSize: '1rem',
                lineHeight: 1.7, maxWidth: '600px',
                marginBottom: '1.5rem'
              }}>{s.description}</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {['WhatsApp AI Bots', 'Automation Systems', 'AI Assistants', 'Predictive Analytics'].map(f => (
                  <span key={f} style={{
                    background: 'white', border: '1px solid #86efac',
                    borderRadius: '8px', padding: '6px 14px',
                    fontSize: '13px', fontWeight: 500, color: '#15803D'
                  }}>{f}</span>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>Starting from</div>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '2rem', fontWeight: 700, color: '#15803D'
              }}>KES {s.starting_price.toLocaleString()}</div>
              <a href="#contact" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: '#15803D', color: 'white',
                padding: '12px 24px', borderRadius: '10px',
                fontSize: '14px', fontWeight: 600,
                textDecoration: 'none', marginTop: '1rem'
              }}>
                Get Started <ArrowRight size={16} />
              </a>
            </div>
          </div>
        ))}

        {/* Other Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {services.filter(s => s.category !== 'AI').map(s => (
            <div key={s.id} style={{
              background: bgMap[s.category] || '#f9fafb',
              border: `1px solid ${colorMap[s.category]}22`,
              borderRadius: '16px', padding: '2rem',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.1)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}>
              <div style={{ color: colorMap[s.category], marginBottom: '1rem' }}>
                {iconMap[s.category]}
              </div>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.4rem', fontWeight: 700,
                color: '#111827', marginBottom: '0.75rem'
              }}>{s.title}</h3>
              <p style={{
                color: '#4B5563', fontSize: '0.95rem',
                lineHeight: 1.6, marginBottom: '1.5rem'
              }}>{s.description}</p>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#9CA3AF' }}>From</div>
                  <div style={{
                    fontSize: '1.1rem', fontWeight: 700,
                    color: colorMap[s.category]
                  }}>KES {s.starting_price.toLocaleString()}</div>
                </div>
                <a href="#contact" style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  color: colorMap[s.category], fontWeight: 600,
                  fontSize: '13px', textDecoration: 'none'
                }}>
                  Inquire <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}