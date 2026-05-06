'use client'
import { useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { works, driveDirect } from './Portfolio'

export default function Featured() {
  const titleRef = useScrollReveal(0)
  const wrapRef  = useScrollReveal(150)
  const [display, setDisplay] = useState<typeof works>([])

  useEffect(() => {
    const shuffled = [...works].sort(() => 0.5 - Math.random()).slice(0, 8)
    setDisplay([...shuffled, ...shuffled]) // duplikat 2x cukup
  }, [])

  const handleClick = (cat: string) => {
    window.dispatchEvent(new CustomEvent('portfolio-filter', { detail: { cat } }))
    const el = document.getElementById('portfolio')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  }

  return (
    <section id="work" className="py-12 relative z-10 overflow-hidden">
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          gap: 16px;
          width: max-content;
          animation: marquee 35s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover { animation-play-state: paused; }
        @media (max-width: 768px) {
          .marquee-track { animation-duration: 25s; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <span ref={titleRef} className="badge mb-4 inline-block">Highlights</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-1">Featured Projects</h2>
        <p className="text-gray-500 mb-1 text-sm">Karya pilihan dari galeri. Klik untuk ke kategorinya.</p>
        <p className="text-xs mb-8" style={{ color: 'rgba(255,255,255,0.18)', letterSpacing: '0.08em' }}>
          scroll otomatis · hover untuk pause
        </p>
      </div>

      {/* Infinite marquee — CSS only, sangat ringan */}
      <div ref={wrapRef} className="relative">
        {/* fade kiri kanan */}
        <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0d0d0d, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #0d0d0d, transparent)' }} />

        <div className="overflow-hidden px-4">
          <div className="marquee-track">
            {display.map((p, i) => (
              <div
                key={i}
                onClick={() => handleClick(p.cat)}
                className="flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer relative"
                style={{
                  width: '240px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(192,57,43,0.4)'
                  e.currentTarget.style.transform   = 'translateY(-4px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.transform   = 'translateY(0)'
                }}
              >
                {/* Badge */}
                <div className="absolute top-2.5 left-2.5 z-10">
                  <span className="text-[9px] uppercase tracking-wider text-white px-2 py-1 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.12)' }}>
                    {p.mediaType}
                  </span>
                </div>

                {/* Thumbnail */}
                <div className="h-40 relative overflow-hidden bg-gray-900">
                  <img
                    src={driveDirect(p.thumb)}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-75 transition-all duration-500"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.transform = 'scale(1.06)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.75'
                      e.currentTarget.style.transform = 'scale(1)'
                    }}
                  />
                  <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.4)' }}>
                    <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full"
                      style={{ background: 'rgba(192,57,43,0.9)' }}>
                      Lihat →
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="px-3 pb-3 pt-3">
                  <p className="text-[9px] font-mono uppercase tracking-widest mb-1" style={{ color: '#c0392b' }}>
                    {p.cat}
                  </p>
                  <h3 className="text-white text-xs font-bold leading-snug line-clamp-2">{p.title}</h3>
                  <div className="flex gap-1 flex-wrap mt-1.5">
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="text-[8px] uppercase"
                        style={{ color: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '999px', padding: '1px 6px' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
