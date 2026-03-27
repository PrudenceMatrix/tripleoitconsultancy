import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Code2, Brain, Wifi } from 'lucide-react'

const services = [
  { icon: <Code2 size={16} />, label: 'Web Development' },
  { icon: <Brain size={16} />, label: 'AI Solutions' },
  { icon: <Shield size={16} />, label: 'Cybersecurity' },
  { icon: <Wifi size={16} />, label: 'IT Support' },
]

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'System Monitoring' },
  { value: '3+', label: 'Years Experience' },
]

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh', paddingTop: '72px',
      display: 'flex', alignItems: 'center',
      background: 'linear-gradient(135deg, #F0FDF4 0%, #dcfce7 50%, #F0FDF4 100%)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(21,128,61,0.08) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-150px', left: '-150px',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(21,128,61,0.06) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* LEFT COLUMN */}
          <div style={{ animation: 'fadeUp 0.8s ease forwards' }}>
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: '#dcfce7', border: '1px solid #86efac',
              borderRadius: '999px', padding: '6px 16px',
              fontSize: '13px', fontWeight: 600, color: '#15803D',
              marginBottom: '1.5rem'
            }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: '#15803D', animation: 'pulse 2s infinite'
              }}></span>
              Nairobi's Premier IT Partner
            </div>

            {/* Headline */}
            <h1 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
              fontWeight: 800, color: '#111827',
              lineHeight: 1.15, marginBottom: '1.5rem'
            }}>
              We build AI systems that{' '}
              <span style={{
                color: '#15803D', position: 'relative',
                display: 'inline-block'
              }}>
                automate
                <span style={{
                  position: 'absolute', bottom: '2px', left: 0, right: 0,
                  height: '3px', background: 'linear-gradient(90deg, #15803D, #86efac)',
                  borderRadius: '2px'
                }}></span>
              </span>{' '}
              business across Africa.
            </h1>

            {/* Subheadline */}
            <p style={{
              color: '#4B5563', fontSize: '1.1rem', lineHeight: 1.7,
              marginBottom: '2rem', maxWidth: '480px'
            }}>
              From WhatsApp AI bots to enterprise cybersecurity — 
              TripleO delivers intelligent technology solutions 
              for forward-thinking businesses.
            </p>

            {/* Service Pills */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '8px',
              marginBottom: '2.5rem'
            }}>
              {services.map(s => (
                <div key={s.label} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: 'white', border: '1px solid #d1fae5',
                  borderRadius: '8px', padding: '6px 14px',
                  fontSize: '13px', fontWeight: 500, color: '#374151',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
                }}>
                  <span style={{ color: '#15803D' }}>{s.icon}</span>
                  {s.label}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '3rem' }}>
              <Link to="/signin" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'linear-gradient(135deg, #15803D, #166534)',
                color: 'white', padding: '14px 28px',
                borderRadius: '10px', fontSize: '15px', fontWeight: 600,
                textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(21,128,61,0.35)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                Client Portal <ArrowRight size={16} />
              </Link>
              <a href="#services" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'white', color: '#15803D',
                border: '2px solid #15803D',
                padding: '14px 28px', borderRadius: '10px',
                fontSize: '15px', fontWeight: 600, textDecoration: 'none',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#f0fdf4'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'white'
                e.currentTarget.style.transform = 'translateY(0)'
              }}>
                Explore Services
              </a>
            </div>

            {/* Stats Row */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1rem', paddingTop: '1.5rem',
              borderTop: '1px solid #d1fae5'
            }}>
              {stats.map(s => (
                <div key={s.label}>
                  <div style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.6rem', fontWeight: 700, color: '#15803D'
                  }}>{s.value}</div>
                  <div style={{ fontSize: '11px', color: '#6B7280', fontWeight: 500 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN — Dashboard Card */}
          <div style={{ position: 'relative', animation: 'fadeUp 0.8s 0.2s ease both' }}>
            {/* Main Card */}
            <div style={{
              background: 'white', borderRadius: '20px',
              padding: '2rem', boxShadow: '0 25px 60px rgba(0,0,0,0.12)',
              border: '1px solid #f0fdf4'
            }}>
              {/* Card Header */}
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: '1.5rem'
              }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }}>
                    CLIENT PORTAL
                  </div>
                  <div style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.1rem', fontWeight: 700, color: '#111827'
                  }}>Project Overview</div>
                </div>
                <div style={{
                  background: '#dcfce7', color: '#15803D',
                  borderRadius: '8px', padding: '6px 12px',
                  fontSize: '12px', fontWeight: 600
                }}>Live</div>
              </div>

              {/* Project Items */}
              {[
                { name: 'Security Audit', client: 'Acme Corp', status: 'In Progress', pct: 72, color: '#15803D' },
                { name: 'AI Integration', client: 'TechStart KE', status: 'Review', pct: 90, color: '#0284c7' },
                { name: 'Web Platform', client: 'RetailPro', status: 'Complete', pct: 100, color: '#7c3aed' },
              ].map(p => (
                <div key={p.name} style={{
                  background: '#f9fafb', borderRadius: '12px',
                  padding: '14px', marginBottom: '10px'
                }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    marginBottom: '8px'
                  }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#111827' }}>
                        {p.name}
                      </div>
                      <div style={{ fontSize: '11px', color: '#6B7280' }}>{p.client}</div>
                    </div>
                    <span style={{
                      fontSize: '11px', fontWeight: 600,
                      color: p.pct === 100 ? '#15803D' : '#374151',
                      background: p.pct === 100 ? '#dcfce7' : '#f3f4f6',
                      padding: '3px 10px', borderRadius: '999px'
                    }}>{p.status}</span>
                  </div>
                  <div style={{
                    height: '6px', background: '#e5e7eb',
                    borderRadius: '999px', overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${p.pct}%`, height: '100%',
                      background: `linear-gradient(90deg, ${p.color}, ${p.color}99)`,
                      borderRadius: '999px',
                      transition: 'width 1s ease'
                    }}></div>
                  </div>
                </div>
              ))}

              {/* Bottom metrics */}
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr',
                gap: '10px', marginTop: '1rem'
              }}>
                <div style={{
                  background: '#f0fdf4', borderRadius: '12px',
                  padding: '14px', textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '1.4rem', fontWeight: 700, color: '#15803D',
                    fontFamily: 'Playfair Display, serif'
                  }}>12</div>
                  <div style={{ fontSize: '11px', color: '#6B7280' }}>Active Clients</div>
                </div>
                <div style={{
                  background: '#eff6ff', borderRadius: '12px',
                  padding: '14px', textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '1.4rem', fontWeight: 700, color: '#0284c7',
                    fontFamily: 'Playfair Display, serif'
                  }}>99.9%</div>
                  <div style={{ fontSize: '11px', color: '#6B7280' }}>Uptime SLA</div>
                </div>
              </div>
            </div>

            {/* Floating Badge 1 */}
            <div style={{
              position: 'absolute', top: '-16px', right: '-16px',
              background: 'white', borderRadius: '12px',
              padding: '10px 16px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', fontWeight: 600, color: '#111827',
              animation: 'float 3s ease-in-out infinite'
            }}>
              <Brain size={16} color="#15803D" />
              AI Powered
            </div>

            {/* Floating Badge 2 */}
            <div style={{
              position: 'absolute', bottom: '-16px', left: '-16px',
              background: 'white', borderRadius: '12px',
              padding: '10px 16px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', fontWeight: 600, color: '#111827',
              animation: 'float 3s ease-in-out infinite 1.5s'
            }}>
              <Shield size={16} color="#15803D" />
              Enterprise Security
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 768px) {
          section > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}