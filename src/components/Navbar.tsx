'use client'
import { useState, useEffect } from 'react'

// Contact dihapus dari sini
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
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="rounded-full px-5 py-2.5 flex items-center justify-between"
            style={{
              background: 'rgba(12,12,12,0.82)',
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
                fontSize: '13px', whiteSpace: 'nowrap', flexShrink: 0,
              }}
            >
              REZA REFKA KURNIAWAN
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

            {/* Kanan: CTA Contact tetap ada */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => goTo('contact')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.88)'
                  e.currentTarget.style.boxShadow  = '0 0 16px rgba(192,57,43,0.35)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white'
                  e.currentTarget.style.boxShadow  = 'none'
                }}
                style={{
                  background: 'white', color: '#0a0a0a',
                  border: 'none', cursor: 'pointer',
                  fontSize: '11px', fontWeight: 700,
                  padding: '7px 14px', borderRadius: '999px',
                  transition: 'all 0.2s ease', whiteSpace: 'nowrap',
                }}
              >
                Contact
              </button>

              {/* Hamburger mobile */}
              <button
                className="lg:hidden"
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
                background: 'rgba(12,12,12,0.95)',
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
            </div>
          )}
        </div>
      </nav>
    </>
  )
}
