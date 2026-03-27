import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(240,253,244,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #bbf7d0' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 2rem',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: '72px'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #15803D, #166534)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(21,128,61,0.35)'
          }}>
            <span style={{ color: 'white', fontWeight: 800, fontSize: '16px' }}>O³</span>
          </div>
          <div>
            <div style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700, fontSize: '17px', color: '#111827',
              lineHeight: 1.1
            }}>TripleO</div>
            <div style={{ fontSize: '10px', color: '#15803D', letterSpacing: '0.12em', fontWeight: 600 }}>
              IT CONSULTANCY
            </div>
          </div>
        </div>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}
             className="hidden-mobile">
          {['Services', 'About', 'Case Studies', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} style={{
              color: '#374151', fontSize: '14px', fontWeight: 500,
              textDecoration: 'none', transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#15803D')}
            onMouseLeave={e => (e.currentTarget.style.color = '#374151')}>
              {link}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: '#dcfce7', borderRadius: '999px',
            padding: '4px 12px', fontSize: '12px', fontWeight: 600, color: '#15803D'
          }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: '#15803D',
              boxShadow: '0 0 0 2px rgba(21,128,61,0.3)',
              animation: 'pulse 2s infinite'
            }}></span>
            Live System
          </div>
          <Link to="/signin" style={{
            background: 'linear-gradient(135deg, #15803D, #166534)',
            color: 'white', padding: '9px 22px', borderRadius: '8px',
            fontSize: '14px', fontWeight: 600, textDecoration: 'none',
            boxShadow: '0 4px 14px rgba(21,128,61,0.3)',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(21,128,61,0.4)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 14px rgba(21,128,61,0.3)'
          }}>
            Sign In
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
            className="show-mobile">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(240,253,244,0.98)', padding: '1rem 2rem 1.5rem',
          borderBottom: '1px solid #bbf7d0'
        }}>
          {['Services', 'About', 'Case Studies', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={{
              display: 'block', padding: '10px 0',
              color: '#374151', fontWeight: 500, textDecoration: 'none',
              borderBottom: '1px solid #dcfce7'
            }}>{link}</a>
          ))}
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  )
}