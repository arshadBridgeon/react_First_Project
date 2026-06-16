import React, { useState, useEffect, useRef } from 'react'
import {
  Smartphone,
  Globe,
  Mail,
  Cpu,
  Sliders,
  Database,
  Layers,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Monitor
} from 'lucide-react'

// Custom Brand SVGs
const GithubIcon = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const LinkedinIcon = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)


// Projects Database
const PROJECTS = [
  {
    id: 'reliant',
    title: 'Reliant Course Admin',
    type: 'mobile',
    typeLabel: 'Mobile App (Flutter)',
    desc: 'An education management administration platform featuring real-time analytics, course tracking, and integrations with Bunny CDN for secured video playback.',
    tech: ['Flutter', 'Dart', 'Provider', 'Bunny Video API', 'Dio Client', 'JSON Schema'],
    appTitle: 'Reliant Course Admin',
    screenData: {
      stat1: { label: 'Active Courses', val: '14' },
      stat2: { label: 'Students Enrolled', val: '2,485' },
      recentItem: { label: 'Flutter UI Design', desc: 'Updated course video links.' },
      status: 'Server Sync Online'
    }
  },
  {
    id: 'vibestream',
    title: 'Vibe Stream Audio Player',
    type: 'mobile',
    typeLabel: 'Mobile App (Flutter)',
    desc: 'Cross-platform audio player application providing spatial binaural beat generators, deep space hum simulation, and cached offline storage.',
    tech: ['Flutter', 'Dart', 'AudioPlayers', 'Sqflite', 'Bloc', 'Path Provider'],
    appTitle: 'Vibe Soundboard',
    screenData: {
      stat1: { label: 'Tracks Cached', val: '38' },
      stat2: { label: 'Session Time', val: '1h 24m' },
      recentItem: { label: 'Binaural Focus Alpha', desc: 'Playing at 10Hz resonance.' },
      status: 'Equalizer Active'
    }
  },
  {
    id: 'zenith',
    title: 'Zenith Task Flow Hub',
    type: 'web',
    typeLabel: 'Web App (React)',
    desc: 'Glassmorphic task coordination hub featuring interactive line metrics charts, client-side encryption vault, and local-storage Kanban boards.',
    tech: ['React.js', 'Vite', 'CSS Custom Props', 'Web Audio API', 'Local Storage'],
    appTitle: 'Zenith Hub Core',
    screenData: {
      stat1: { label: 'Sprint Tasks', val: '8' },
      stat2: { label: 'System Health', val: '98%' },
      recentItem: { label: 'JWT Security Patch', desc: 'Completed review phase.' },
      status: 'Sync Mode Active'
    }
  }
]

// Skills Database
const SKILLS = [
  {
    category: 'Mobile Engineering',
    icon: <Smartphone size={18} />,
    items: [
      { name: 'Flutter Framework', level: 95 },
      { name: 'Dart Language', level: 95 },
      { name: 'State Management (Provider/Bloc)', level: 90 },
      { name: 'Custom Painters & Animations', level: 85 }
    ]
  },
  {
    category: 'Web & Tools',
    icon: <Monitor size={18} />,
    items: [
      { name: 'React.js', level: 75 },
      { name: 'HTML5 & Responsive CSS', level: 80 },
      { name: 'Git & Version Control', level: 90 },
      { name: 'REST APIs & Integrations', level: 95 }
    ]
  },
  {
    category: 'Architecture & DB',
    icon: <Layers size={18} />,
    items: [
      { name: 'App Store & Play Store Deploy', level: 90 },
      { name: 'Local DB (Sqflite, Hive)', level: 88 },
      { name: 'Bunny CDN & Video APIs', level: 85 },
      { name: 'Firebase Services', level: 90 }
    ]
  }
]

function App() {
  // Theme & Layout States
  const [theme, setTheme] = useState('dark')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(PROJECTS[0])
  
  // Simulated Phone Interactive States
  const [phoneTaps, setPhoneTaps] = useState(0)
  const [phoneMuted, setPhoneMuted] = useState(false)
  const [phoneScreenState, setPhoneScreenState] = useState('home') // home | settings

  // Contact Form States
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState(false)

  // Toast System
  const [toast, setToast] = useState({ message: '', visible: false })
  const showToast = (message) => {
    setToast({ message, visible: true })
    setTimeout(() => setToast({ message: '', visible: false }), 3000)
  }

  // Effect to apply/remove dark theme class
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark-theme')
    } else {
      root.classList.remove('dark-theme')
    }
  }, [theme])

  // Project selector change trigger
  const handleSelectProject = (proj) => {
    setSelectedProject(proj)
    setPhoneScreenState('home')
    showToast(`Loaded ${proj.title} on phone simulator!`)
  }

  // Handle Form Submission
  const handleFormSubmit = (e) => {
    e.preventDefault()
    setFormError('')
    
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in all details.')
      return
    }
    
    // Simple email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email.trim())) {
      setFormError('Please provide a valid email.')
      return
    }

    setFormSuccess(true)
    showToast('Message sent successfully!')
    setForm({ name: '', email: '', message: '' })
  }

  // Filter projects list
  const filteredProjects = PROJECTS.filter(p => {
    if (activeFilter === 'all') return true
    return p.type === activeFilter
  })

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      {/* Background Animated Orbs */}
      <div className="mesh-gradient-container">
        <div className="mesh-orb orb-1"></div>
        <div className="mesh-orb orb-2"></div>
        <div className="mesh-orb orb-3"></div>
      </div>

      {/* Toast Notification */}
      {toast.visible && (
        <div className="notification-banner" style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          padding: '12px 20px',
          background: 'var(--bg-card)',
          border: '1px solid var(--color-primary)',
          borderRadius: 'var(--radius-sm)',
          boxShadow: 'var(--shadow-lg), 0 0 15px var(--color-glow)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 1000,
          color: 'var(--text-heading)',
          animation: 'slide-in-toast 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{toast.message}</span>
        </div>
      )}

      {/* Navigation Header */}
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo-wrapper">
            <div className="logo-icon">M</div>
            <span>Muhammed Arshad Mc</span>
          </div>

          <div className="nav-actions">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="theme-toggle-btn"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#contact" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              Let's Connect
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container hero-section">
        <div className="hero-content">
          <span className="hero-subtitle">Cross-Platform Application Engineer</span>
          <h1 className="hero-title">Crafting Premium Mobile Experiences with Flutter</h1>
          <p className="hero-bio">
            Hi, I am Muhammed Arshad Mc. I build high-performance, beautiful iOS and Android apps with 
            Flutter & Dart. From robust state architecture to fluid user interface animations, I design apps 
            that feel responsive and natural.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-avatar-container">
            <div className="hero-badge badge-top">
              <span>Mobile Architect</span>
              <span>🚀</span>
            </div>
            <img src="/profile.jpg" alt="Muhammed Arshad Mc" className="hero-avatar" />
            <div className="hero-badge badge-bottom">
              <span>⚡</span>
              <span>Flutter Specialist</span>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase layout (Projects + Phone Simulator) */}
      <section id="projects" className="container showcase-layout">
        <div>
          <div className="projects-header">
            <h2>Featured Projects</h2>
            <div className="filter-group">
              <button
                className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                All
              </button>
              <button
                className={`filter-btn ${activeFilter === 'mobile' ? 'active' : ''}`}
                onClick={() => setActiveFilter('mobile')}
              >
                Mobile
              </button>
              <button
                className={`filter-btn ${activeFilter === 'web' ? 'active' : ''}`}
                onClick={() => setActiveFilter('web')}
              >
                Web
              </button>
            </div>
          </div>

          <div className="projects-list">
            {filteredProjects.map((proj, index) => (
              <div
                key={proj.id}
                className={`project-card fade-in-up ${selectedProject.id === proj.id ? 'selected' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
                onClick={() => handleSelectProject(proj)}
              >
                <div className="project-title-bar">
                  <h3 className="project-title">{proj.title}</h3>
                  <span className="project-type-tag">{proj.typeLabel}</span>
                </div>
                <p className="project-desc">{proj.desc}</p>
                <div className="project-tech-stack">
                  {proj.tech.map((t, idx) => (
                    <span key={idx} className="tech-tag">{t}</span>
                  ))}
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600, marginTop: '16px' }}>
                  <span>Simulate this App</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Device Simulator */}
        <div className="simulator-panel">
          <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} style={{ color: 'var(--color-primary)' }} />
            <span>Interactive Simulator</span>
          </h3>

          <div className="device-frame">
            {/* iPhone 17 Pro Dynamic Island */}
            <div className="device-dynamic-island">
              <div className="dynamic-island-camera" />
              <div className="dynamic-island-sensor" />
            </div>

            {/* iPhone 17 Pro Status Bar */}
            <div className="iphone-status-bar">
              <span className="iphone-time">9:41</span>
              <div className="iphone-status-icons">
                <svg width="12" height="12" viewBox="0 0 24 18" fill="currentColor" style={{ opacity: 0.9 }}>
                  <rect x="2" y="14" width="3" height="4" rx="0.5" />
                  <rect x="7" y="10" width="3" height="8" rx="0.5" />
                  <rect x="12" y="6" width="3" height="12" rx="0.5" />
                  <rect x="17" y="1" width="3" height="17" rx="0.5" />
                </svg>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.9 }}>
                  <path d="M12 20h.01M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 14 0M1.5 9.5a15 15 0 0 1 21 0" />
                </svg>
                <svg width="17" height="10" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.9 }}>
                  <rect x="2" y="2" width="16" height="8" rx="2" />
                  <line x1="20" y1="4" x2="20" y2="8" />
                  <rect x="4" y="4" width="10" height="4" fill="currentColor" />
                </svg>
              </div>
            </div>

            <div className="device-screen">
              {/* Flutter App Header */}
              <div className="flutter-appbar">
                <div className="flutter-appbar-title">
                  <div className="flutter-logo-mini" />
                  <span>{selectedProject.appTitle}</span>
                </div>
              </div>

              {/* Phone Content Screen */}
              {phoneScreenState === 'home' ? (
                <div className="flutter-body">
                  <div className="flutter-card">
                    <div style={{ fontSize: '0.65rem', color: '#38bdf8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Flutter Widget Module
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, margin: '4px 0 8px' }}>
                      Device Live Mock
                    </div>
                    <p style={{ fontSize: '0.7rem', color: '#94a3b8', lineHeight: 1.4 }}>
                      You are previewing data values for the <strong>{selectedProject.title}</strong> project. Tap button below to trigger interaction.
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div className="flutter-card" style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8' }}>
                        {selectedProject.screenData.stat1.val}
                      </div>
                      <div style={{ fontSize: '0.6rem', color: '#64748b', fontWeight: 600 }}>
                        {selectedProject.screenData.stat1.label}
                      </div>
                    </div>

                    <div className="flutter-card" style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8' }}>
                        {selectedProject.screenData.stat2.val}
                      </div>
                      <div style={{ fontSize: '0.6rem', color: '#64748b', fontWeight: 600 }}>
                        {selectedProject.screenData.stat2.label}
                      </div>
                    </div>
                  </div>

                  <div className="flutter-card">
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#38bdf8', marginBottom: '4px' }}>
                      Recent Event
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                      {selectedProject.screenData.recentItem.label}
                    </div>
                    <div style={{ fontSize: '0.65rem', color: '#94a3b8', marginTop: '2px' }}>
                      {selectedProject.screenData.recentItem.desc}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setPhoneTaps(prev => prev + 1)
                      showToast(`Mock Flutter Event dispatched! Tap count: ${phoneTaps + 1}`)
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #0284c7, #0ea5e9)',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '10px',
                      color: 'white',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      marginTop: 'auto',
                      textAlign: 'center',
                      boxShadow: '0 4px 8px rgba(14,165,233,0.3)'
                    }}
                  >
                    Tap to Dispatch Event ({phoneTaps})
                  </button>
                </div>
              ) : (
                // Settings tab content
                <div className="flutter-body">
                  <div className="flutter-card">
                    <div className="flutter-phone-title">Simulator Settings</div>
                    <p className="flutter-phone-text" style={{ marginBottom: '12px' }}>
                      Configure mock device diagnostics parameters.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span>Diagnostic Logs</span>
                      <span style={{ color: '#10b981', fontWeight: 600 }}>ENABLED</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span>Sound Effects</span>
                      <button
                        onClick={() => {
                          setPhoneMuted(!phoneMuted)
                          showToast(phoneMuted ? 'Mock sound enabled' : 'Mock sound muted')
                        }}
                        style={{ background: 'none', border: 'none', color: '#38bdf8', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
                      >
                        {phoneMuted ? 'MUTED' : 'PLAYING'}
                      </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', padding: '6px 0' }}>
                      <span>Mock Status</span>
                      <span style={{ color: '#94a3b8' }}>{selectedProject.screenData.status}</span>
                    </div>
                  </div>

                  <div className="flutter-card" style={{ marginTop: 'auto', background: 'rgba(56,189,248,0.05)', borderColor: 'rgba(56,189,248,0.2)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#38bdf8', marginBottom: '2px' }}>
                      Dart Compiler Version
                    </div>
                    <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontFamily: 'monospace' }}>
                      v3.4.1 cross-compile active
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="flutter-navbar">
                <button
                  className={`flutter-nav-btn ${phoneScreenState === 'home' ? 'active' : ''}`}
                  onClick={() => setPhoneScreenState('home')}
                >
                  <Smartphone size={16} />
                  <span>Home</span>
                </button>
                <button
                  className={`flutter-nav-btn ${phoneScreenState === 'settings' ? 'active' : ''}`}
                  onClick={() => setPhoneScreenState('settings')}
                >
                  <Sliders size={16} />
                  <span>Settings</span>
                </button>
              </div>
            </div>
            {/* iOS Home swipe indicator bar */}
            <div className="iphone-home-indicator" />
          </div>

          <div className="simulator-label">
            <Smartphone size={14} style={{ color: 'var(--color-primary)' }} />
            <span>Interactive Simulator</span>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="container">
          <h2 style={{ marginBottom: '8px' }}>Technical Expertise</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
            My core technical competencies and tools stack in mobile and web development.
          </p>

          <div className="skills-grid">
            {SKILLS.map((cat, idx) => (
              <div key={idx} className="skills-category-card fade-in-up" style={{ animationDelay: `${idx * 0.15}s` }}>
                <div className="skill-category-title">
                  {cat.icon}
                  <span>{cat.category}</span>
                </div>
                <div className="skill-list">
                  {cat.items.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-item-row">
                      <div className="skill-item-info">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="skill-bar-bg">
                        <div
                          className="skill-bar-fill"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2>Get In Touch</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
            Have a project in mind or looking to hire? Fill out the form or reach out directly!
          </p>

          <div className="contact-layout">
            <div className="contact-info-panel">
              <div className="contact-card-inline fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="contact-label">Email Me</div>
                  <div className="contact-val">arshadmc@reliant.dev</div>
                </div>
              </div>

              <div className="contact-card-inline fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="contact-icon-box">
                  <LinkedinIcon size={20} />
                </div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-val">linkedin.com/in/muhammed-arshad-mc</div>
                </div>
              </div>

              <div className="contact-card-inline fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="contact-icon-box">
                  <GithubIcon size={20} />
                </div>
                <div>
                  <div className="contact-label">GitHub</div>
                  <div className="contact-val">github.com/muhammed-arshad-mc</div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-panel fade-in-up" style={{ animationDelay: '0.3s' }}>
              {formSuccess ? (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <CheckCircle2 size={48} style={{ color: '#10b981', marginBottom: '16px' }} />
                  <h3>Message Sent!</h3>
                  <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '0.9rem' }}>
                    Thank you. I will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setFormSuccess(false)}
                    className="btn btn-primary"
                    style={{ marginTop: '24px' }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit}>
                  {formError && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', background: 'rgba(239,68,68,0.1)', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.85rem' }}>
                      <AlertCircle size={16} />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Jane Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="e.g. jane@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-textarea"
                      rows="4"
                      placeholder="How can I help you?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: '10px' }}>
                    <Send size={16} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Muhammed Arshad Mc. Built with React & Vite. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
