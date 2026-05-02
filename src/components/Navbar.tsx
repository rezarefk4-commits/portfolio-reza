'use client'
import { useState, useEffect } from 'react'

const links = [
  { label: 'Home',        id: 'home'         },
  { label: 'Services',    id: 'services'      },
  { label: 'Highlights',  id: 'work'          },
  { label: 'Credentials', id: 'certification' },
  { label: 'About Me',    id: 'about'         },
  { label: 'Portfolio',   id: 'portfolio'     },
  { label: 'Tools',       id: 'tools'         },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [activeId,  setActiveId]  = useState('home')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      for (const { id } of [...links].reverse()) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 120) {
          setActiveId(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
    setActiveId(id)
    setMenuOpen(false)
  }

  return (
    <>
      <style>{`
        @keyframes navglow {
          0%,100% { opacity: 0.7; }
          50%      { opacity: 1.0; }
        }
      `}</style>

      <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div
            className="rounded-full px-4 md:px-5 py-2.5 flex items-center justify-between"
            style={{
              background: 'rgba(12,12,12,0.88)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none',
              transition: 'box-shadow 0.4s ease',
            }}
          >
            {/* Logo */}
            <button
              onClick={() => goTo('home')}
              style={{
                background: 'none', border: 'none',
                cursor: 'pointer', padding: 0,
                fontWeight: 700, color: 'white',
                fontSize: '12px', whiteSpace: 'nowrap', flexShrink: 0,
                letterSpacing: '0.05em',
              }}
            >
              REZA REFKA
            </button>

            {/* Nav links desktop */}
            <div className="hidden lg:flex items-center gap-0.5">
              {links.map(({ label, id }) => {
                const isActive  = activeId  === id
                const isHovered = hoveredId === id
                return (
                  <button
                    key={id}
                    onClick={() => goTo(id)}
                    onMouseEnter={() => setHoveredId(id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="relative px-3 py-1.5 rounded-full text-xs"
                    style={{
                      background: isActive
                        ? 'rgba(192,57,43,0.18)'
                        : isHovered
                        ? 'rgba(255,255,255,0.06)'
                        : 'transparent',
                      border: 'none', cursor: 'pointer',
                      color: isActive || isHovered ? 'white' : 'rgba(255,255,255,0.42)',
                      textShadow: isHovered
                        ? '0 0 10px rgba(192,57,43,0.95), 0 0 22px rgba(192,57,43,0.4)'
                        : isActive
                        ? '0 0 8px rgba(192,57,43,0.5)'
                        : 'none',
                      transition: 'all 0.22s ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {label}
                    {isActive && (
                      <span style={{
                        position: 'absolute', bottom: 1,
                        left: '50%', transform: 'translateX(-50%)',
                        width: 3, height: 3, borderRadius: '50%',
                        background: '#c0392b', boxShadow: '0 0 6px #c0392b',
                        display: 'block',
                        animation: 'navglow 2s ease-in-out infinite',
                      }} />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Kanan: Instagram + HIRE ME + hamburger */}
            <div className="flex items-center gap-2">
              {/* Instagram icon */}
              <a
                href="https://instagram.com/rezarefka"
                target="_blank"
                rel="noreferrer"
                title="Instagram"
                className="hidden md:flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  color: 'rgba(255,255,255,0.55)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(192,57,43,0.15)'
                  e.currentTarget.style.borderColor = 'rgba(192,57,43,0.4)'
                  e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.55)'
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>

              {/* HIRE ME button */}
              <button
                onClick={() => goTo('contact')}
                className="btn-hire text-xs px-4 py-2 hidden md:block"
                style={{ fontSize: '11px', padding: '7px 14px' }}
              >
                Hire Me ✦
              </button>

              {/* Contact (mobile) */}
              <button
                onClick={() => goTo('contact')}
                className="md:hidden"
                style={{
                  background: '#c0392b', color: 'white',
                  border: 'none', cursor: 'pointer',
                  fontSize: '11px', fontWeight: 700,
                  padding: '6px 12px', borderRadius: '999px',
                }}
              >
                Hire Me
              </button>

              {/* Hamburger */}
              <button
                className="lg:hidden ml-1"
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                  background: 'none', border: 'none',
                  cursor: 'pointer', padding: '4px',
                  display: 'flex', flexDirection: 'column', gap: '5px',
                }}
              >
                {[0,1,2].map(i => (
                  <span key={i} style={{
                    display: 'block', width: 20, height: 1.5,
                    background: 'white', borderRadius: 2,
                    transition: 'all 0.3s ease',
                    transform: menuOpen
                      ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                      : i === 2 ? 'rotate(-45deg) translate(5px,-5px)'
                      : 'scaleX(0)'
                      : 'none',
                  }} />
                ))}
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <div
              className="lg:hidden mt-2 rounded-2xl p-4 flex flex-col gap-1"
              style={{
                background: 'rgba(12,12,12,0.97)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {links.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => goTo(id)}
                  style={{
                    background: activeId === id ? 'rgba(192,57,43,0.15)' : 'none',
                    border: 'none', cursor: 'pointer',
                    color: activeId === id ? 'white' : 'rgba(255,255,255,0.5)',
                    fontSize: '14px', textAlign: 'left',
                    padding: '10px 16px', borderRadius: '12px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {label}
                </button>
              ))}
              <a
                href="https://instagram.com/rezarefka"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: '14px', textAlign: 'left',
                  padding: '10px 16px', borderRadius: '12px',
                  textDecoration: 'none',
                }}
              >
                📷 Instagram
              </a>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}
