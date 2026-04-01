import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(6,13,6,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(21,128,61,0.2)' : 'none',
      transition: 'all 0.4s ease',
      padding: '0 2rem',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: '76px'
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #15803D, #166534)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(21,128,61,0.5)',
            fontWeight: 800, fontSize: '16px', color: 'white',
            fontFamily: 'Playfair Display, serif'
          }}>O³</div>
          <div>
            <div style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700, fontSize: '18px', color: 'white',
              lineHeight: 1.1
            }}>TripleO</div>
            <div style={{ fontSize: '9px', color: '#15803D', letterSpacing: '0.2em', fontWeight: 700 }}>
              IT CONSULTANCY
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          {['Services', 'Pricing', 'Case Studies', 'About', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} style={{
              color: '#6b8f6b', fontSize: '14px', fontWeight: 500,
              textDecoration: 'none', transition: 'color 0.2s',
              letterSpacing: '0.02em'
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#86efac'}
            onMouseLeave={e => e.currentTarget.style.color = '#6b8f6b'}>
              {link}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'rgba(21,128,61,0.1)',
            border: '1px solid rgba(21,128,61,0.3)',
            borderRadius: '999px', padding: '5px 14px',
            fontSize: '12px', fontWeight: 600, color: '#86efac'
          }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: '#15803D',
              boxShadow: '0 0 8px rgba(21,128,61,0.8)',
              animation: 'pulse 2s infinite',
              display: 'inline-block'
            }}></span>
            Live
          </div>
          <Link to="/signin" style={{
            background: 'linear-gradient(135deg, #15803D, #166534)',
            color: 'white', padding: '10px 24px', borderRadius: '10px',
            fontSize: '14px', fontWeight: 600, textDecoration: 'none',
            boxShadow: '0 0 20px rgba(21,128,61,0.3)',
            transition: 'all 0.2s'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 0 30px rgba(21,128,61,0.5)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 0 20px rgba(21,128,61,0.3)'
          }}>
            Sign In
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#86efac', display: 'none' }}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div style={{
          background: 'rgba(6,13,6,0.98)', padding: '1rem 2rem 1.5rem',
          borderBottom: '1px solid rgba(21,128,61,0.2)'
        }}>
          {['Services', 'Pricing', 'Case Studies', 'About', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={{
              display: 'block', padding: '12px 0',
              color: '#6b8f6b', fontWeight: 500, textDecoration: 'none',
              borderBottom: '1px solid rgba(21,128,61,0.1)',
              fontSize: '15px'
            }}>{link}</a>
          ))}
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </nav>
  )
}