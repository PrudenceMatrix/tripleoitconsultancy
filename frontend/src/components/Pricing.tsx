import { useState } from 'react'
import { Check, Zap, Shield, Code2, Brain, Headphones, ArrowRight } from 'lucide-react'

const pricingData = {
  ai: {
    label: 'AI Solutions',
    icon: <Brain size={20} />,
    color: '#15803D',
    bg: '#f0fdf4',
    border: '#86efac',
    tiers: [
      {
        name: 'Starter',
        price: 35000,
        period: 'project',
        desc: 'Perfect for businesses starting their AI journey',
        features: [
          'WhatsApp FAQ Bot (up to 50 intents)',
          'Basic lead qualification',
          'OpenAI GPT-4o integration',
          'WhatsApp Cloud API setup',
          '30 days post-launch support',
          'Basic analytics dashboard'
        ],
        badge: null
      },
      {
        name: 'Professional',
        price: 85000,
        period: 'project',
        desc: 'Full AI automation for growing businesses',
        features: [
          'Advanced WhatsApp AI Bot (unlimited intents)',
          'Multi-channel AI (WhatsApp + Web)',
          'Custom AI model fine-tuning',
          'CRM integration (HubSpot/Salesforce)',
          'AI sales agent with lead scoring',
          'Real-time analytics + reporting',
          '90 days post-launch support',
          'Monthly model performance reviews'
        ],
        badge: 'Most Popular'
      },
      {
        name: 'Enterprise',
        price: 0,
        period: 'custom',
        desc: 'Full AI transformation for large organizations',
        features: [
          'Custom AI agents for every department',
          'Multi-language support (Swahili + English)',
          'Private LLM deployment on your servers',
          'AI-powered business intelligence',
          'Full API ecosystem integration',
          'Dedicated AI engineer',
          '12 months SLA support',
          'Quarterly AI strategy reviews'
        ],
        badge: 'Custom'
      }
    ]
  },
  cyber: {
    label: 'Cybersecurity',
    icon: <Shield size={20} />,
    color: '#dc2626',
    bg: '#fef2f2',
    border: '#fca5a5',
    tiers: [
      {
        name: 'Basic Audit',
        price: 30000,
        period: 'project',
        desc: 'Essential security assessment for SMEs',
        features: [
          'Network vulnerability scan',
          'Web application security test',
          'Security report + recommendations',
          'Staff awareness training (1 session)',
          'Basic firewall configuration review'
        ],
        badge: null
      },
      {
        name: 'Advanced Pentest',
        price: 80000,
        period: 'project',
        desc: 'Full penetration testing + remediation',
        features: [
          'Full penetration testing (web + network)',
          'Social engineering simulation',
          'Dark web exposure check',
          'Incident response playbook',
          'Security awareness training (3 sessions)',
          'Remediation support (30 days)',
          'Compliance gap analysis (ISO 27001)'
        ],
        badge: 'Recommended'
      },
      {
        name: 'Managed Security',
        price: 25000,
        period: 'month',
        desc: '24/7 security monitoring + response',
        features: [
          '24/7 threat monitoring (SOC)',
          'Real-time incident response',
          'Monthly security reports',
          'Quarterly penetration tests',
          'Compliance management',
          'Dedicated security analyst',
          'Emergency response SLA: 2hrs'
        ],
        badge: 'Best Value'
      }
    ]
  },
  web: {
    label: 'Web Development',
    icon: <Code2 size={20} />,
    color: '#0284c7',
    bg: '#eff6ff',
    border: '#93c5fd',
    tiers: [
      {
        name: 'Business Site',
        price: 25000,
        period: 'project',
        desc: 'Professional website for your business',
        features: [
          'Up to 5 pages',
          'Mobile responsive design',
          'Contact form + lead capture',
          'Basic SEO setup',
          'Google Analytics integration',
          '3 months hosting included'
        ],
        badge: null
      },
      {
        name: 'Web Application',
        price: 80000,
        period: 'project',
        desc: 'Custom web app with full backend',
        features: [
          'Custom React/Next.js frontend',
          'FastAPI/Node.js backend',
          'Database design + setup',
          'User authentication + roles',
          'API integrations (M-Pesa, SMS)',
          'Admin dashboard',
          '6 months support'
        ],
        badge: 'Popular'
      },
      {
        name: 'Enterprise System',
        price: 0,
        period: 'custom',
        desc: 'Full enterprise platform build',
        features: [
          'Multi-tenant architecture',
          'Microservices + Docker',
          'CI/CD pipeline setup',
          'Load balancing + scaling',
          'Full security hardening',
          'Dedicated dev team',
          '12 months SLA'
        ],
        badge: 'Custom'
      }
    ]
  },
  support: {
    label: 'IT Support',
    icon: <Headphones size={20} />,
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#c4b5fd',
    tiers: [
      {
        name: 'Basic',
        price: 10000,
        period: 'month',
        desc: 'Essential IT support for small teams',
        features: [
          'Up to 10 users',
          'Remote support (business hours)',
          'Email + ticketing system',
          'Monthly system health check',
          'Software updates management'
        ],
        badge: null
      },
      {
        name: 'Business',
        price: 25000,
        period: 'month',
        desc: 'Full IT support for growing businesses',
        features: [
          'Up to 50 users',
          '24/7 remote support',
          'On-site visits (2x monthly)',
          'Network management',
          'Hardware procurement support',
          'IT strategy consulting',
          'Response SLA: 4 hours'
        ],
        badge: 'Most Popular'
      },
      {
        name: 'Enterprise',
        price: 0,
        period: 'custom',
        desc: 'Dedicated IT team for large organizations',
        features: [
          'Unlimited users',
          'Dedicated on-site engineer',
          'Full infrastructure management',
          'Disaster recovery planning',
          'IT roadmap consulting',
          'Response SLA: 1 hour',
          'Annual IT audit'
        ],
        badge: 'Custom'
      }
    ]
  }
}

type ServiceKey = keyof typeof pricingData

export default function Pricing() {
  const [activeService, setActiveService] = useState<ServiceKey>('ai')
  const current = pricingData[activeService]

  return (
    <section id="pricing" style={{
      padding: '6rem 2rem',
      background: 'linear-gradient(135deg, #F0FDF4, #ffffff)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-block',
            background: '#dcfce7', color: '#15803D',
            borderRadius: '999px', padding: '6px 18px',
            fontSize: '13px', fontWeight: 600, marginBottom: '1rem'
          }}>Transparent Pricing</div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, color: '#111827', marginBottom: '1rem'
          }}>Honest prices.<br />Exceptional value.</h2>
          <p style={{
            color: '#6B7280', fontSize: '1.05rem',
            maxWidth: '550px', margin: '0 auto', lineHeight: 1.7
          }}>
            All prices in Kenyan Shillings. Enterprise pricing is custom — 
            complexity, timeline and scope determine the final quote.
          </p>
        </div>

        {/* Service Tabs */}
        <div style={{
          display: 'flex', justifyContent: 'center',
          gap: '12px', marginBottom: '3rem', flexWrap: 'wrap'
        }}>
          {(Object.keys(pricingData) as ServiceKey[]).map(key => {
            const s = pricingData[key]
            const isActive = activeService === key
            return (
              <button key={key} onClick={() => setActiveService(key)} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 20px', borderRadius: '10px',
                border: `2px solid ${isActive ? s.color : '#e5e7eb'}`,
                background: isActive ? s.bg : 'white',
                color: isActive ? s.color : '#6B7280',
                fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.2s'
              }}>
                <span style={{ color: isActive ? s.color : '#9CA3AF' }}>{s.icon}</span>
                {s.label}
              </button>
            )
          })}
        </div>

        {/* Pricing Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {current.tiers.map((tier, i) => (
            <div key={tier.name} style={{
              background: 'white',
              border: `2px solid ${i === 1 ? current.color : '#e5e7eb'}`,
              borderRadius: '20px', padding: '2rem',
              position: 'relative',
              boxShadow: i === 1 ? `0 20px 60px ${current.color}20` : '0 4px 20px rgba(0,0,0,0.06)',
              transform: i === 1 ? 'scale(1.02)' : 'scale(1)',
              transition: 'all 0.2s'
            }}>
              {tier.badge && (
                <div style={{
                  position: 'absolute', top: '-14px', left: '50%',
                  transform: 'translateX(-50%)',
                  background: current.color, color: 'white',
                  padding: '4px 16px', borderRadius: '999px',
                  fontSize: '12px', fontWeight: 700,
                  whiteSpace: 'nowrap'
                }}>{tier.badge}</div>
              )}

              <div style={{ color: current.color, marginBottom: '1rem' }}>
                {current.icon}
              </div>

              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.4rem', fontWeight: 700,
                color: '#111827', marginBottom: '0.5rem'
              }}>{tier.name}</h3>

              <p style={{
                color: '#6B7280', fontSize: '13px',
                lineHeight: 1.6, marginBottom: '1.5rem'
              }}>{tier.desc}</p>

              <div style={{ marginBottom: '1.5rem' }}>
                {tier.price === 0 ? (
                  <div style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '2rem', fontWeight: 800, color: current.color
                  }}>Custom Quote</div>
                ) : (
                  <div>
                    <span style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '2rem', fontWeight: 800, color: '#111827'
                    }}>KES {tier.price.toLocaleString()}</span>
                    <span style={{ color: '#9CA3AF', fontSize: '14px' }}>
                      {' '}/ {tier.period}
                    </span>
                  </div>
                )}
              </div>

              <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
                {tier.features.map(f => (
                  <li key={f} style={{
                    display: 'flex', alignItems: 'flex-start',
                    gap: '8px', padding: '6px 0',
                    fontSize: '13px', color: '#374151',
                    borderBottom: '1px solid #f9fafb'
                  }}>
                    <Check size={14} color={current.color} style={{ marginTop: '2px', flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>

              <a href="#contact" style={{
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '8px',
                background: i === 1 ? current.color : 'white',
                color: i === 1 ? 'white' : current.color,
                border: `2px solid ${current.color}`,
                padding: '12px', borderRadius: '10px',
                fontSize: '14px', fontWeight: 600,
                textDecoration: 'none', transition: 'all 0.2s'
              }}>
                {tier.price === 0 ? 'Request Quote' : 'Get Started'}
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div style={{
          textAlign: 'center', marginTop: '3rem',
          padding: '1.5rem',
          background: '#f9fafb', borderRadius: '16px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            <Zap size={16} color="#15803D" />
            <span style={{ fontWeight: 600, color: '#111827', fontSize: '14px' }}>
              All prices are starting points
            </span>
          </div>
          <p style={{ color: '#6B7280', fontSize: '13px', maxWidth: '600px', margin: '0 auto' }}>
            Final pricing depends on project complexity, timeline, integrations required 
            and team size. Contact us for a free consultation and accurate quote.
          </p>
        </div>
      </div>
    </section>
  )
}