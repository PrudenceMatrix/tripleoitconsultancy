import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Code2, Brain, Wifi, ChevronDown } from 'lucide-react'

const counters = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 24, suffix: '/7', label: 'System Monitoring' },
  { value: 3, suffix: '+', label: 'Years Excellence' },
]

function useCounter(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!started) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return { count, setStarted }
}

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, setStarted } = useCounter(value)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [setStarted])

  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: 800,
        background: 'linear-gradient(135deg, #86efac, #15803D)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        lineHeight: 1
      }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: '13px', color: '#6b8f6b', fontWeight: 500, marginTop: '6px', letterSpacing: '0.05em' }}>
        {label}
      </div>
    </div>
  )
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <section style={{
      minHeight: '100vh',
      background: '#060d06',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}>

      {/* Animated Grid Background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(21,128,61,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(21,128,61,0.08) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        animation: 'gridMove 20s linear infinite',
      }} />

      {/* Radial Glow — Follows Mouse */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 800px 600px at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(21,128,61,0.15) 0%, transparent 70%)`,
        transition: 'background 0.3s ease',
        pointerEvents: 'none'
      }} />

      {/* Top Left Orb */}
      <div style={{
        position: 'absolute', top: '-200px', left: '-200px',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(21,128,61,0.2) 0%, transparent 70%)',
        animation: 'float 8s ease-in-out infinite',
        pointerEvents: 'none'
      }} />

      {/* Bottom Right Orb */}
      <div style={{
        position: 'absolute', bottom: '-150px', right: '-150px',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(21,128,61,0.12) 0%, transparent 70%)',
        animation: 'float 10s ease-in-out infinite reverse',
        pointerEvents: 'none'
      }} />

      {/* Decorative Lines */}
      <div style={{
        position: 'absolute', top: '20%', right: '5%',
        width: '1px', height: '200px',
        background: 'linear-gradient(180deg, transparent, rgba(21,128,61,0.5), transparent)',
        animation: 'pulse 3s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute', top: '60%', left: '3%',
        width: '1px', height: '150px',
        background: 'linear-gradient(180deg, transparent, rgba(21,128,61,0.3), transparent)',
        animation: 'pulse 4s ease-in-out infinite 1s'
      }} />

      {/* Floating Tech Badges */}
      {[
        { icon: <Brain size={14} />, text: 'AI Powered', top: '25%', right: '8%', delay: '0s' },
        { icon: <Shield size={14} />, text: 'Enterprise Security', top: '65%', left: '5%', delay: '1s' },
        { icon: <Code2 size={14} />, text: 'Full Stack', bottom: '30%', right: '6%', delay: '2s' },
      ].map((badge, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: badge.top, bottom: (badge as any).bottom,
          left: badge.left, right: badge.right,
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(21,128,61,0.3)',
          backdropFilter: 'blur(12px)',
          borderRadius: '999px',
          padding: '8px 16px',
          display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '12px', fontWeight: 600, color: '#86efac',
          animation: `float 4s ease-in-out infinite ${badge.delay}`,
          zIndex: 2
        } as React.CSSProperties}>
          {badge.icon} {badge.text}
        </div>
      ))}

      {/* Main Content */}
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '8rem 2rem 4rem',
        position: 'relative', zIndex: 3,
        width: '100%'
      }}>

        {/* Top Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          background: 'rgba(21,128,61,0.1)',
          border: '1px solid rgba(21,128,61,0.3)',
          borderRadius: '999px', padding: '8px 20px',
          marginBottom: '2.5rem',
          animation: 'fadeUp 0.8s ease forwards'
        }}>
          <div style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: '#15803D',
            boxShadow: '0 0 12px rgba(21,128,61,0.8)',
            animation: 'pulse 2s infinite'
          }} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#86efac', letterSpacing: '0.05em' }}>
            NAIROBI'S PREMIER AI-DRIVEN TECHNOLOGY COMPANY
          </span>
        </div>

        {/* Main Headline */}
        <div style={{ maxWidth: '900px', marginBottom: '2rem', animation: 'fadeUp 0.8s 0.1s ease both' }}>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: 800,
            color: 'white',
            lineHeight: 1.05,
            marginBottom: '0',
            letterSpacing: '-0.02em'
          }}>
            We Build AI Systems
          </h1>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: '0',
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #86efac 0%, #15803D 50%, #86efac 100%)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'shimmer 4s linear infinite'
          }}>
            That Transform
          </h1>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: 800,
            color: 'white',
            lineHeight: 1.05,
            letterSpacing: '-0.02em'
          }}>
            African Business.
          </h1>
        </div>

        {/* Subheadline */}
        <p style={{
          color: '#6b8f6b',
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          lineHeight: 1.8,
          maxWidth: '580px',
          marginBottom: '3rem',
          animation: 'fadeUp 0.8s 0.2s ease both'
        }}>
          From intelligent WhatsApp automation to enterprise cybersecurity — 
          TripleO delivers technology solutions that don't just work, 
          they give you a competitive edge.
        </p>

        {/* Service Pills */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '10px',
          marginBottom: '3rem',
          animation: 'fadeUp 0.8s 0.3s ease both'
        }}>
          {[
            { icon: <Brain size={14} />, label: 'AI Solutions', color: '#15803D' },
            { icon: <Shield size={14} />, label: 'Cybersecurity', color: '#dc2626' },
            { icon: <Code2 size={14} />, label: 'Web Development', color: '#0284c7' },
            { icon: <Wifi size={14} />, label: 'IT Support', color: '#7c3aed' },
          ].map(s => (
            <div key={s.label} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px', padding: '8px 16px',
              fontSize: '13px', fontWeight: 500, color: '#9CA3AF',
              transition: 'all 0.2s', cursor: 'default'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = s.color
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.color = '#9CA3AF'
            }}>
              <span style={{ color: s.color }}>{s.icon}</span>
              {s.label}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex', gap: '16px', flexWrap: 'wrap',
          marginBottom: '5rem',
          animation: 'fadeUp 0.8s 0.4s ease both'
        }}>
          <Link to="/signin" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'linear-gradient(135deg, #15803D, #166534)',
            color: 'white', padding: '16px 32px',
            borderRadius: '12px', fontSize: '15px', fontWeight: 700,
            textDecoration: 'none',
            boxShadow: '0 0 40px rgba(21,128,61,0.4)',
            transition: 'all 0.3s',
            letterSpacing: '0.02em'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 0 60px rgba(21,128,61,0.6)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 0 40px rgba(21,128,61,0.4)'
          }}>
            Access Client Portal <ArrowRight size={18} />
          </Link>
          <a href="#services" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'transparent',
            color: '#86efac',
            border: '1px solid rgba(21,128,61,0.4)',
            padding: '16px 32px', borderRadius: '12px',
            fontSize: '15px', fontWeight: 600,
            textDecoration: 'none',
            transition: 'all 0.3s'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(21,128,61,0.1)'
            e.currentTarget.style.borderColor = '#15803D'
            e.currentTarget.style.transform = 'translateY(-3px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = 'rgba(21,128,61,0.4)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}>
            Explore Services
          </a>
        </div>

        {/* Stats Row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem',
          padding: '2.5rem',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(21,128,61,0.15)',
          borderRadius: '20px',
          backdropFilter: 'blur(10px)',
          animation: 'fadeUp 0.8s 0.5s ease both'
        }}>
          {counters.map(c => (
            <Counter key={c.label} {...c} />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '6px',
        color: '#4a7c59', fontSize: '11px',
        letterSpacing: '0.15em', textTransform: 'uppercase',
        animation: 'bounce 2s ease-in-out infinite',
        zIndex: 3
      }}>
        <span>Scroll</span>
        <ChevronDown size={16} />
      </div>

      <style>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(60px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  )
}