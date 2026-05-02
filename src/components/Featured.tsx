'use client'
import { useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { works, driveDirect } from './Portfolio'

export default function Featured() {
  const scrollRef  = useRef<HTMLDivElement>(null)
  const titleRef   = useScrollReveal(0)
  const wrapRef    = useScrollReveal(150)

  // Acak & duplikat untuk infinite loop mulus
  const [display, setDisplay] = useState<typeof works>([])

  useEffect(() => {
    const shuffled = [...works].sort(() => 0.5 - Math.random()).slice(0, 10)
    // Duplikat 3x supaya scroll infinite tidak terasa "loncat"
    setDisplay([...shuffled, ...shuffled, ...shuffled])
  }, [])

  // ── Smooth infinite scroll ────────────────────────────────────
  useEffect(() => {
    const el = scrollRef.current
    if (!el || display.length === 0) return

    // Set posisi awal ke bagian tengah (duplikat kedua)
    // supaya bisa scroll ke kiri maupun kanan tanpa limit
    const setMid = () => {
      const oneThird = el.scrollWidth / 3
      el.scrollLeft = oneThird
    }
    setMid()

    let animId: number
    let paused  = false
    const speed = 0.55

    const tick = () => {
      if (!paused) {
        el.scrollLeft += speed

        // Saat mendekati akhir → loncat ke tengah (seamless)
        const oneThird = el.scrollWidth / 3
        if (el.scrollLeft >= oneThird * 2) {
          el.scrollLeft = oneThird
        }
        // Saat terlalu jauh ke kiri
        if (el.scrollLeft <= 0) {
          el.scrollLeft = oneThird
        }
      }
      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)

    const pause  = () => { paused = true }
    const resume = () => { paused = false }

    el.addEventListener('mouseenter', pause)
    el.addEventListener('mouseleave', resume)
    el.addEventListener('touchstart', pause,  { passive: true })
    el.addEventListener('touchend',   resume, { passive: true })

    return () => {
      cancelAnimationFrame(animId)
      el.removeEventListener('mouseenter', pause)
      el.removeEventListener('mouseleave', resume)
      el.removeEventListener('touchstart', pause)
      el.removeEventListener('touchend',   resume)
    }
  }, [display])

  // ── Klik karya → scroll ke portfolio + filter kategori ────────
  const handleClick = (cat: string) => {
    // Kirim custom event ke Portfolio
    window.dispatchEvent(new CustomEvent('portfolio-filter', { detail: { cat } }))
  }

  return (
    <section id="work" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <span ref={titleRef} className="badge mb-6 inline-block">Highlights</span>
        <h2 className="text-4xl font-bold text-white mb-2">Featured Projects</h2>
        <p className="text-gray-500 mb-2 text-sm">
          Karya pilihan dari galeri. Klik untuk langsung ke kategorinya.
        </p>
        {/* Hint scroll */}
        <p className="text-xs mb-10" style={{ color: 'rgba(255,255,255,0.18)', letterSpacing: '0.08em' }}>
          ← scroll otomatis · hover untuk pause →
        </p>

        {/* Wrapper glass */}
        <div
          ref={wrapRef}
          className="rounded-3xl p-4"
          style={{
            background:    'rgba(255,255,255,0.02)',
            border:        '1px solid rgba(255,255,255,0.06)',
            backdropFilter:'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          {/* Scroll container */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', cursor: 'grab' }}
          >
            <style>{`.feat-scroll::-webkit-scrollbar{display:none}`}</style>

            {display.map((p, i) => (
              <div
                key={i}
                onClick={() => handleClick(p.cat)}
                className="flex-shrink-0 w-68 rounded-2xl overflow-hidden cursor-pointer group relative transition-all duration-300"
                style={{
                  width:      '272px',
                  background: 'rgba(255,255,255,0.03)',
                  border:     '1px solid rgba(255,255,255,0.08)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(192,57,43,0.4)'
                  e.currentTarget.style.transform   = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow   = '0 16px 40px rgba(0,0,0,0.4)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.transform   = 'translateY(0)'
                  e.currentTarget.style.boxShadow   = 'none'
                }}
              >
                {/* Badge tipe */}
                <div className="absolute top-3 left-3 z-10">
                  <span
                    className="text-[9px] font-mono uppercase tracking-wider text-white px-2.5 py-1 rounded-full"
                    style={{
                      background:    'rgba(0,0,0,0.65)',
                      border:        '1px solid rgba(255,255,255,0.10)',
                      backdropFilter:'blur(4px)',
                    }}
                  >
                    {p.mediaType}
                  </span>
                </div>

                {/* Thumbnail */}
                <div className="h-44 relative overflow-hidden bg-gray-900">
                  <img
                    src={driveDirect(p.thumb)}
                    alt={p.title}
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-108 transition-all duration-700"
                    style={{ transition: 'transform 0.7s ease, opacity 0.5s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  {/* Play overlay */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'rgba(0,0,0,0.45)' }}
                  >
                    <div
                      className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold"
                      style={{ background: 'rgba(192,57,43,0.9)', boxShadow: '0 0 20px rgba(192,57,43,0.5)' }}
                    >
                      Lihat Kategori →
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="px-4 pb-4 pt-3.5">
                  <p className="text-[9px] font-mono uppercase tracking-widest mb-1" style={{ color: '#c0392b' }}>
                    {p.cat}
                  </p>
                  <h3 className="text-white text-xs font-bold leading-snug mb-2 line-clamp-2 group-hover:text-red-400 transition-colors">
                    {p.title}
                  </h3>
                  <div className="flex gap-1.5 flex-wrap">
                    {p.tags.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="text-[8px] uppercase"
                        style={{ color: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '999px', padding: '1px 7px' }}
                      >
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
