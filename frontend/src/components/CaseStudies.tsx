import { ArrowRight, ExternalLink } from 'lucide-react'

const cases = [
  {
    tag: 'AI Solutions',
    tagColor: '#15803D',
    tagBg: '#f0fdf4',
    title: 'WhatsApp AI Bot for Retail Business',
    client: 'Retail Client — Nairobi',
    desc: 'Built a fully automated WhatsApp AI assistant that handles customer inquiries, product recommendations and order tracking. Reduced customer service workload by 70%.',
    results: ['70% reduction in manual responses', '24/7 automated customer support', '3x increase in lead conversion', 'KES 2M+ in automated sales monthly'],
    tech: ['OpenAI GPT-4o', 'WhatsApp Cloud API', 'FastAPI', 'PostgreSQL'],
    color: '#15803D'
  },
  {
    tag: 'Cybersecurity',
    tagColor: '#dc2626',
    tagBg: '#fef2f2',
    title: 'Full Security Audit for Fintech Startup',
    client: 'Fintech Client — Nairobi',
    desc: 'Conducted comprehensive penetration testing, identified 23 critical vulnerabilities and implemented full remediation. Client passed ISO 27001 certification.',
    results: ['23 critical vulnerabilities patched', 'ISO 27001 certification achieved', 'Zero security incidents post-audit', '100% compliance with CBK guidelines'],
    tech: ['Kali Linux', 'Burp Suite', 'OWASP', 'Nmap'],
    color: '#dc2626'
  },
  {
    tag: 'Web Development',
    tagColor: '#0284c7',
    tagBg: '#eff6ff',
    title: 'Enterprise Management Portal',
    client: 'Enterprise Client — Kenya',
    desc: 'Designed and built a full-stack enterprise management system with client portal, project tracking, lead management and real-time reporting dashboard.',
    results: ['Full client portal launched in 3 weeks', 'Real-time project tracking', 'Integrated M-Pesa payment gateway', '40% improvement in team productivity'],
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    color: '#0284c7'
  }
]

export default function CaseStudies() {
  return (
    <section id="case-studies" style={{
      padding: '6rem 2rem',
      background: '#111827',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(21,128,61,0.2)',
            border: '1px solid rgba(21,128,61,0.3)',
            color: '#86efac',
            borderRadius: '999px', padding: '6px 18px',
            fontSize: '13px', fontWeight: 600, marginBottom: '1rem'
          }}>Proof of Work</div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, color: 'white', marginBottom: '1rem'
          }}>Results we've delivered.</h2>
          <p style={{ color: '#9CA3AF', fontSize: '1.05rem', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>
            Real projects. Real outcomes. Real businesses transformed 
            by TripleO technology solutions.
          </p>
        </div>

        {/* Cases Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {cases.map(c => (
            <div key={c.title} style={{
              background: '#1a2a1a',
              border: '1px solid #1f2e1f',
              borderRadius: '20px', padding: '2rem',
              transition: 'all 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = c.color
              e.currentTarget.style.transform = 'translateY(-4px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#1f2e1f'
              e.currentTarget.style.transform = 'translateY(0)'
            }}>
              {/* Tag */}
              <div style={{
                display: 'inline-block',
                background: c.tagBg, color: c.tagColor,
                borderRadius: '8px', padding: '4px 12px',
                fontSize: '12px', fontWeight: 600,
                marginBottom: '1rem'
              }}>{c.tag}</div>

              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.3rem', fontWeight: 700,
                color: 'white', marginBottom: '0.5rem'
              }}>{c.title}</h3>

              <div style={{ fontSize: '12px', color: '#6b8f6b', marginBottom: '1rem', fontWeight: 500 }}>
                {c.client}
              </div>

              <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {c.desc}
              </p>

              {/* Results */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '12px', color: '#6b8f6b', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Results
                </div>
                {c.results.map(r => (
                  <div key={r} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '4px 0', fontSize: '13px', color: '#d1fae5'
                  }}>
                    <span style={{ color: c.color, fontSize: '16px' }}>✓</span> {r}
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                {c.tech.map(t => (
                  <span key={t} style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#9CA3AF', borderRadius: '6px',
                    padding: '4px 10px', fontSize: '12px', fontWeight: 500
                  }}>{t}</span>
                ))}
              </div>

              <a href="#contact" style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                color: c.color, fontSize: '13px', fontWeight: 600,
                textDecoration: 'none'
              }}>
                Start a similar project <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="#contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'linear-gradient(135deg, #15803D, #166534)',
            color: 'white', padding: '14px 32px', borderRadius: '10px',
            fontSize: '15px', fontWeight: 600, textDecoration: 'none',
            boxShadow: '0 4px 20px rgba(21,128,61,0.4)'
          }}>
            Discuss Your Project <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}