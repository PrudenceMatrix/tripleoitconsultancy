import { API_URL } from '../config'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, FolderOpen, Users, TrendingUp, Shield, Brain, Code2, Bell, ChevronRight } from 'lucide-react'

interface Project {
  id: number
  title: string
  status: string
  progress: number
  budget: number
}

interface Lead {
  id: number
  full_name: string
  email: string
  service_interest: string
  status: string
  created_at: string
}

const statusColor: Record<string, string> = {
  new: '#0284c7', contacted: '#7c3aed', qualified: '#15803D',
  proposal: '#d97706', won: '#15803D', lost: '#dc2626',
  discovery: '#6B7280', active: '#15803D', review: '#d97706',
  complete: '#15803D', on_hold: '#dc2626'
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [leads, setLeads] = useState<Lead[]>([])
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { navigate('/signin'); return }
    fetch(`${API_URL}/projects/`).then(r => r.json()).then(setProjects).catch(() => {})
    fetch(`${API_URL}/leads/`).then(r => r.json()).then(setLeads).catch(() => {})
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/signin')
  }

  const stats = [
    { label: 'Active Projects', value: projects.filter(p => p.status === 'active').length, icon: <FolderOpen size={20} />, color: '#15803D', bg: '#f0fdf4' },
    { label: 'Total Leads', value: leads.length, icon: <Users size={20} />, color: '#0284c7', bg: '#eff6ff' },
    { label: 'New Leads', value: leads.filter(l => l.status === 'new').length, icon: <TrendingUp size={20} />, color: '#7c3aed', bg: '#f5f3ff' },
    { label: 'Completed', value: projects.filter(p => p.status === 'complete').length, icon: <Shield size={20} />, color: '#d97706', bg: '#fffbeb' },
  ]

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <TrendingUp size={16} /> },
    { id: 'projects', label: 'Projects', icon: <FolderOpen size={16} /> },
    { id: 'leads', label: 'Leads', icon: <Users size={16} /> },
    { id: 'services', label: 'Services', icon: <Brain size={16} /> },
    { id: 'security', label: 'Security', icon: <Shield size={16} /> },
    { id: 'development', label: 'Development', icon: <Code2 size={16} /> },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', display: 'flex' }}>

      {/* Sidebar */}
      <div style={{
        width: '240px', background: '#111827', minHeight: '100vh',
        padding: '1.5rem', display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: 0, bottom: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2.5rem' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #15803D, #166534)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: '14px', color: 'white'
          }}>O³</div>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: 'white', fontSize: '15px' }}>TripleO</div>
            <div style={{ fontSize: '10px', color: '#15803D', letterSpacing: '0.1em' }}>PORTAL</div>
          </div>
        </div>

        {navItems.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 14px', borderRadius: '10px', border: 'none',
            background: activeTab === item.id ? '#15803D' : 'transparent',
            color: activeTab === item.id ? 'white' : '#9CA3AF',
            fontSize: '14px', fontWeight: 500, cursor: 'pointer',
            marginBottom: '4px', width: '100%', textAlign: 'left',
            transition: 'all 0.2s'
          }}>{item.icon} {item.label}
          </button>
        ))}

        <button onClick={handleLogout} style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '10px 14px', borderRadius: '10px', border: 'none',
          background: 'transparent', color: '#9CA3AF',
          fontSize: '14px', cursor: 'pointer', marginTop: 'auto',
          width: '100%', textAlign: 'left'
        }}><LogOut size={16} /> Sign Out
        </button>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '240px', flex: 1, padding: '2rem' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', fontWeight: 700, color: '#111827' }}>
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p style={{ color: '#6B7280', fontSize: '14px' }}>TripleO IT Consultancy Platform</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button
              title="Notifications"
              aria-label="Notifications"
              style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '10px', cursor: 'pointer' }}>
              <Bell size={18} color="#6B7280" />
            </button>
            <div style={{ background: '#15803D', color: 'white', borderRadius: '10px', padding: '8px 16px', fontSize: '13px', fontWeight: 600 }}>
              CEO Brian
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, marginBottom: '1rem' }}>{s.icon}</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 700, color: '#111827' }}>{s.value}</div>
              <div style={{ fontSize: '13px', color: '#6B7280' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Projects */}
        {(activeTab === 'overview' || activeTab === 'projects') && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: '#111827' }}>Projects</h2>
              <span style={{ fontSize: '13px', color: '#15803D', fontWeight: 600 }}>{projects.length} total</span>
            </div>
            {projects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#9CA3AF' }}>
                No projects yet. Create your first project.
              </div>
            ) : projects.map(p => (
              <div key={p.id} style={{ background: '#f9fafb', borderRadius: '12px', padding: '1rem 1.25rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: '#111827', marginBottom: '4px' }}>{p.title}</div>
                  <div style={{ height: '6px', background: '#e5e7eb', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{ width: `${p.progress}%`, height: '100%', background: 'linear-gradient(90deg, #15803D, #86efac)', borderRadius: '999px' }}></div>
                  </div>
                </div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: statusColor[p.status] || '#6B7280', background: `${statusColor[p.status]}15`, padding: '4px 10px', borderRadius: '999px' }}>{p.status}</span>
                <ChevronRight size={16} color="#9CA3AF" />
              </div>
            ))}
          </div>
        )}

        {/* Leads */}
        {(activeTab === 'overview' || activeTab === 'leads') && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: '#111827' }}>Recent Leads</h2>
              <span style={{ fontSize: '13px', color: '#15803D', fontWeight: 600 }}>{leads.length} total</span>
            </div>
            {leads.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#9CA3AF' }}>No leads yet.</div>
            ) : leads.map(l => (
              <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#15803D', fontSize: '14px' }}>
                    {l.full_name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: '#111827', fontSize: '14px' }}>{l.full_name}</div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>{l.email}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '12px', color: '#6B7280' }}>{l.service_interest}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: statusColor[l.status] || '#6B7280', background: `${statusColor[l.status]}15`, padding: '4px 10px', borderRadius: '999px' }}>{l.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}