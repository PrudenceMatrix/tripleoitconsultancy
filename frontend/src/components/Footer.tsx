export default function Footer() {
  return (
    <footer style={{
      background: '#111827', color: 'white',
      padding: '3rem 2rem'
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '2fr 1fr 1fr',
        gap: '3rem', marginBottom: '2rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #15803D, #166534)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: '14px'
            }}>O³</div>
            <div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>TripleO</div>
              <div style={{ fontSize: '10px', color: '#15803D', letterSpacing: '0.1em' }}>IT CONSULTANCY</div>
            </div>
          </div>
          <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: 1.7, maxWidth: '300px' }}>
            AI-driven technology solutions for forward-thinking businesses across Africa.
          </p>
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: '1rem', color: '#F9FAFB' }}>Services</div>
          {['AI Solutions', 'Cybersecurity', 'Web Development', 'IT Support'].map(s => (
            <a key={s} href="#services" style={{
              display: 'block', color: '#9CA3AF',
              fontSize: '14px', marginBottom: '8px', textDecoration: 'none'
            }}>{s}</a>
          ))}
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: '1rem', color: '#F9FAFB' }}>Company</div>
          {['About', 'Case Studies', 'Contact', 'Client Portal'].map(s => (
            <a key={s} href={`#${s.toLowerCase()}`} style={{
              display: 'block', color: '#9CA3AF',
              fontSize: '14px', marginBottom: '8px', textDecoration: 'none'
            }}>{s}</a>
          ))}
        </div>
      </div>
      <div style={{
        borderTop: '1px solid #1F2937', paddingTop: '1.5rem',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '1rem'
      }}>
        <p style={{ color: '#6B7280', fontSize: '13px' }}>
          © 2025 TripleO IT Consultancy. Built in Nairobi 🇰🇪
        </p>
        <p style={{ color: '#6B7280', fontSize: '13px' }}>
          Brian Ongatia · Jeremiah Obed · Vincent Otieno
        </p>
      </div>
    </footer>
  )
}