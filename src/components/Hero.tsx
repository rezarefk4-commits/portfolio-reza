'use client'

import Image from 'next/image'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useCountUp } from '@/hooks/useCountUp'
import VisitorCounter from '@/components/VisitorCounter'

// ── Stat card dengan animasi elegan ──────────────────────────────
function StatCard({
  target,
  suffix,
  label,
  delay,
}: {
  target: number
  suffix: string
  label: string
  delay: number
}) {
  const revealRef                = useScrollReveal(delay)
  const { count, ref: countRef } = useCountUp(target, 1800)

  const isDone = count >= target

  return (
    <>
      <style>{`
        @keyframes stat-pulse {
          0%,100% { box-shadow: 0 0 0px rgba(192,57,43,0); }
          50%      { box-shadow: 0 0 20px rgba(192,57,43,0.22); }
        }
        @keyframes line-grow {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }
        @keyframes done-flash {
          0%   { color: #e8836a; }
          60%  { color: #ffffff; }
          100% { color: #ffffff; }
        }
      `}</style>

      <div
        ref={revealRef}
        className="relative px-4 py-4 rounded-xl overflow-hidden group cursor-default"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          animation: 'stat-pulse 3s ease-in-out infinite',
          animationDelay: `${delay}ms`,
          transition: 'border-color 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'rgba(192,57,43,0.4)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, rgba(192,57,43,0.10) 0%, transparent 70%)',
          }}
        />

        {/* Angka */}
        <p
          ref={countRef}
          className="relative text-2xl font-black tabular-nums"
          style={{
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: '-0.02em',
            animation: isDone ? 'done-flash 0.5s ease forwards' : 'none',
          }}
        >
          <span
            style={{
              color: !isDone && count > 0 ? '#e07050' : 'white',
              transition: 'color 0.2s ease',
            }}
          >
            {count}
          </span>
          <span style={{ color: '#c0392b', fontWeight: 900 }}>{suffix}</span>
        </p>

        {/* Label */}
        <p className="text-xs text-gray-500 mt-1 relative tracking-wide">{label}</p>

        {/* Garis merah muncul saat selesai */}
        {isDone && (
          <div
            className="absolute bottom-0 left-0 h-px origin-left"
            style={{
              width: '100%',
              background: 'linear-gradient(90deg, #c0392b, rgba(192,57,43,0.2), transparent)',
              animation: 'line-grow 0.5s ease forwards',
            }}
          />
        )}
      </div>
    </>
  )
}

// ── Main Hero ─────────────────────────────────────────────────────
export default function Hero({ isVisible = true }: { isVisible?: boolean }) {
  const headingRef = useScrollReveal(0)
  const descRef    = useScrollReveal(100)
  const btnRef     = useScrollReveal(200)
  const cardRef    = useScrollReveal(150)

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ===== KIRI ===== */}
          <div className="space-y-6">
            <span className="badge">Data Science • Visual Strategy • Multimedia Arts</span>

            <div ref={headingRef}>
              <p className="text-gray-400 text-lg mb-1">Reza Refka Kurniawan</p>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Creative Intelligence
              </h1>
            </div>

            <p ref={descRef} className="text-gray-400 text-base leading-relaxed max-w-md">
              Menyelaraskan logika sains data dan intuisi visual guna menghadirkan solusi komunikasi digital yang akurat, komunikatif, dan berdampak luas.
            </p>

            <div ref={btnRef} className="space-y-6 pt-2">
              <div className="flex items-center gap-4">
                <a href="#work" className="btn-primary">See Portfolio</a>
                <a href="#contact" className="btn-ghost">Contact</a>
              </div>
              
              {/* Visitor Counter */}
              <div className="pt-2">
                <VisitorCounter />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <StatCard target={5}    suffix="+" label="Years in Creative" delay={300} />
              <StatCard target={4}    suffix=""  label="Core Skills"       delay={450} />
              <StatCard target={1000} suffix="+" label="Output Project"    delay={600} />
            </div>
          </div>

          {/* ===== KANAN: Profile Card ===== */}
          <div ref={cardRef} style={{ perspective: '1000px' }}>
            <div
              className="rounded-2xl p-5 space-y-4 group"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="flex items-start gap-4">
                {/* Foto */}
                <div
                  className="relative flex-shrink-0 rounded-2xl overflow-hidden transition-all duration-500 ease-out"
                  style={{ width: '120px', height: '160px' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform  = 'translateZ(50px) scale(1.1) rotateY(-5deg)'
                    e.currentTarget.style.boxShadow  = '0 20px 30px rgba(0,0,0,0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform  = 'translateZ(0px) scale(1) rotateY(0deg)'
                    e.currentTarget.style.boxShadow  = 'none'
                  }}
                >
                  <Image
                    src="/images/profile.jpg"
                    fill
                    alt="Reza"
                    className="object-cover object-top transition-transform duration-700 hover:scale-110"
                    priority
                  />
                </div>

                <div className="flex-1 py-1 space-y-2">
                  <h2 className="text-xl font-bold text-white">Hai! Saya Reza.</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    <i>Bachelor Of Computer Science | GPA 3.91</i>
                  </p>
                  <div>
                    <span
                      className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full"
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.10)',
                        color: 'rgba(255,255,255,0.75)',
                      }}
                    >
                      📍 Makassar, Indonesia
                    </span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {[
                      { label: 'IG',       href: 'https://instagram.com' },
                      { label: 'Linkedin', href: 'https://linkedin.com'  },
                      { label: 'Brand',    href: 'https://instagram.com' },
                    ].map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs px-4 py-1.5 rounded-full transition-all duration-200"
                        style={{
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          color: 'rgba(255,255,255,0.8)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(192,57,43,0.6)'
                          e.currentTarget.style.color       = 'white'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                          e.currentTarget.style.color       = 'rgba(255,255,255,0.8)'
                        }}
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

              <div className="grid grid-cols-2 gap-2">
                {['Graphic Design', 'Photography', 'Videography', 'Editing'].map((skill) => (
                  <button
                    key={skill}
                    className="text-sm text-gray-300 py-2.5 px-4 rounded-xl text-center transition-all duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.09)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background  = 'rgba(192,57,43,0.12)'
                      e.currentTarget.style.borderColor = 'rgba(192,57,43,0.35)'
                      e.currentTarget.style.color       = 'white'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background  = 'rgba(255,255,255,0.05)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
                      e.currentTarget.style.color       = 'rgb(209,213,219)'
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}