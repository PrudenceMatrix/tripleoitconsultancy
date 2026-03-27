export default function About() {
  const founders = [
    {
      name: 'Brian Machayo Ongatia',
      role: 'Founder & CEO',
      initial: 'B',
      color: '#15803D',
      bg: '#f0fdf4',
      bio: 'AI Engineer & Full Stack Developer. APIs and scalable platform architecture.Architect of TripleO\'s technical vision and AI product suite.'
    },
    {
      name: 'Jeremiah Obed',
      role: 'CTO',
      initial: 'J',
      color: '#0284c7',
      bg: '#eff6ff',
      bio: 'Backend systems specialist. Drives infrastructure, APIs and scalable platform architecture.'
    },
    {
      name: 'Vincent Otieno',
      role: 'Head of Product & UX',
      initial: 'V',
      color: '#7c3aed',
      bg: '#f5f3ff',
      bio: 'Frontend engineer and product designer. Owns the TripleO user experience across all platforms.'
    },
  ]

  return (
    <section id="about" style={{
      padding: '6rem 2rem',
      background: '#F0FDF4',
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
          }}>The Origin Story</div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, color: '#111827',
            marginBottom: '1rem'
          }}>Three founders.<br />One vision.</h2>
        </div>

        {/* Origin Story Block */}
        <div style={{
          background: 'white', borderRadius: '20px',
          padding: '3rem', marginBottom: '3rem',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
          borderLeft: '4px solid #15803D'
        }}>
          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '1.4rem', color: '#111827',
            lineHeight: 1.8, fontStyle: 'italic',
            marginBottom: '1rem'
          }}>
            "“We build the brains behind modern businesses—AI-powered,              security-driven, and engineered for scale.”
                — CEO Brian Ongatia."
          </p>
          <p style={{ color: '#4B5563', lineHeight: 1.7 }}>
            Built from Nairobi with the ambition to 
            deliver world-class AI and technology solutions across the continent.
          </p>
        </div>

        {/* Founders Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {founders.map(f => (
            <div key={f.name} style={{
              background: 'white', borderRadius: '16px',
              padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{
                width: '60px', height: '60px', borderRadius: '16px',
                background: f.bg, border: `2px solid ${f.color}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', fontWeight: 800, color: f.color,
                fontFamily: 'Playfair Display, serif',
                marginBottom: '1rem'
              }}>{f.initial}</div>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.2rem', fontWeight: 700,
                color: '#111827', marginBottom: '4px'
              }}>{f.name}</div>
              <div style={{
                fontSize: '13px', fontWeight: 600,
                color: f.color, marginBottom: '1rem',
                textTransform: 'uppercase', letterSpacing: '0.05em'
              }}>{f.role}</div>
              <p style={{ color: '#4B5563', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {f.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}