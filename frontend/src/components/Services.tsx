import { Brain, Shield, Code2, Wifi, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: <Brain size={28} />,
    tag: 'PRIMARY',
    title: 'AI Solutions',
    description: 'WhatsApp AI bots, automation systems, and intelligent assistants that transform how your business operates.',
    features: ['WhatsApp AI Bots', 'Process Automation', 'AI Assistants', 'Data Intelligence'],
    color: '#15803D',
    bg: '#f0fdf4',
    border: '#86efac',
    primary: true
  },
  {
    icon: <Shield size={28} />,
    tag: 'SECURITY',
    title: 'Cybersecurity',
    description: 'Enterprise-grade protection through penetration testing, network audits, and real-time threat detection.',
    features: ['Penetration Testing', 'Network Audits', 'Threat Detection', 'Security Training'],
    color: '#dc2626',
    bg: '#fef2f2',
    border: '#fca5a5',
    primary: false
  },
  {
    icon: <Code2 size={28} />,
    tag: 'DEVELOPMENT',
    title: 'Web Development',
    description: 'Custom systems, dashboards, and web applications built for performance and scale.',
    features: ['Custom Systems', 'Dashboards', 'API Integrations', 'Mobile Apps'],
    color: '#0284c7',
    bg: '#eff6ff',
    border: '#93c5fd',
    primary: false
  },
  {
    icon: <Wifi size={28} />,
    tag: 'SUPPORT',
    title: 'IT Support',
    description: 'Reliable infrastructure management, maintenance, and 24/7 system monitoring for your business.',
    features: ['Infrastructure', 'Maintenance', '24/7 Monitoring', 'Incident Response'],
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#c4b5fd',
    primary: false
  }
]

export default function Services() {
  return (
    <section id="services" style={{
      padding: '6rem 2rem',
      background: 'white'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-block',
            background: '#dcfce7', color: '#15803D',
            borderRadius: '999px', padding: '6px 16px',
            fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.1em', marginBottom: '1rem'
          }}>
            WHAT WE DO
          </div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, color: '#111827',
            marginBottom: '1rem'
          }}>
            One company. Four capabilities.
          </h2>
          <p style={{
            color: '#6B7280', fontSize: '1.1rem',
            maxWidth: '500px', margin: '0 auto', lineHeight: 1.7
          }}>
            AI-first by design. Every service we offer is enhanced 
            by intelligent automation.
          </p>
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem'
        }}>
          {services.map(s => (
            <div key={s.title} style={{
              background: s.primary ? 
                'linear-gradient(135deg, #15803D, #166534)' : 'white',
              borderRadius: '20px',
              padding: '2rem',
              border: s.primary ? 'none' : `1px solid ${s.border}`,
              boxShadow: s.primary ?
                '0 20px 50px rgba(21,128,61,0.35)' :
                '0 4px 20px rgba(0,0,0,0.06)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              transform: s.primary ? 'scale(1.03)' : 'scale(1)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = s.primary ? 'scale(1.05)' : 'translateY(-4px)'
              e.currentTarget.style.boxShadow = s.primary ?
                '0 30px 60px rgba(21,128,61,0.45)' :
                '0 12px 40px rgba(0,0,0,0.12)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = s.primary ? 'scale(1.03)' : 'scale(1)'
              e.currentTarget.style.boxShadow = s.primary ?
                '0 20px 50px rgba(21,128,61,0.35)' :
                '0 4px 20px rgba(0,0,0,0.06)'
            }}>

              {/* Tag */}
              <div style={{
                display: 'inline-block',
                background: s.primary ? 'rgba(255,255,255,0.2)' : s.bg,
                color: s.primary ? 'white' : s.color,
                borderRadius: '6px', padding: '3px 10px',
                fontSize: '10px', fontWeight: 700,
                letterSpacing: '0.1em', marginBottom: '1.2rem'
              }}>
                {s.tag}
              </div>

              {/* Icon */}
              <div style={{
                color: s.primary ? 'white' : s.color,
                marginBottom: '1rem'
              }}>
                {s.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.4rem', fontWeight: 700,
                color: s.primary ? 'white' : '#111827',
                marginBottom: '0.75rem'
              }}>
                {s.title}
              </h3>

              {/* Description */}
              <p style={{
                color: s.primary ? 'rgba(255,255,255,0.85)' : '#6B7280',
                fontSize: '14px', lineHeight: 1.7,
                marginBottom: '1.5rem'
              }}>
                {s.description}
              </p>

              {/* Features */}
              <ul style={{ listStyle: 'none', marginBottom: '1.5rem' }}>
                {s.features.map(f => (
                  <li key={f} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    fontSize: '13px', fontWeight: 500,
                    color: s.primary ? 'rgba(255,255,255,0.9)' : '#374151',
                    padding: '4px 0'
                  }}>
                    <span style={{
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: s.primary ? 'rgba(255,255,255,0.6)' : s.color,
                      flexShrink: 0
                    }}></span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                color: s.primary ? 'white' : s.color,
                fontSize: '14px', fontWeight: 600,
                cursor: 'pointer'
              }}>
                Learn More <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}