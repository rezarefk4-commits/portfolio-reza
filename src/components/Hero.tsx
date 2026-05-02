'use client'

import Image from 'next/image'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useCountUp } from '@/hooks/useCountUp'
import VisitorCounter from '@/components/VisitorCounter'

function StatCard({
  target, suffix, label, delay,
}: {
  target: number; suffix: string; label: string; delay: number
}) {
  const revealRef                = useScrollReveal(delay)
  const { count, ref: countRef } = useCountUp(target, 1800)
  const isDone = count >= target

  return (
    <div
      ref={revealRef}
      className="relative px-4 py-4 rounded-xl overflow-hidden cursor-default"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(192,57,43,0.4)'
        e.currentTarget.style.boxShadow = '0 0 20px rgba(192,57,43,0.12)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <p ref={countRef} className="relative text-2xl font-black tabular-nums" style={{ letterSpacing: '-0.02em' }}>
        <span style={{ color: 'white' }}>{count}</span>
        <span style={{ color: '#c0392b', fontWeight: 900 }}>{suffix}</span>
      </p>
      <p className="text-xs text-gray-500 mt-1 tracking-wide">{label}</p>
      {isDone && (
        <div className="absolute bottom-0 left-0 h-px" style={{
          width: '100%',
          background: 'linear-gradient(90deg, #c0392b, rgba(192,57,43,0.2), transparent)',
        }} />
      )}
    </div>
  )
}

export default function Hero() {
  const headingRef = useScrollReveal(0)
  const descRef    = useScrollReveal(100)
  const btnRef     = useScrollReveal(200)
  const cardRef    = useScrollReveal(150)

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* ===== KIRI ===== */}
          <div className="space-y-5">
            <span className="badge">Data Science • Visual Strategy • Multimedia Arts</span>

            <div ref={headingRef}>
              <p className="text-gray-400 text-base mb-1">Reza Refka Kurniawan</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Creative Intelligence
              </h1>
            </div>

            <p ref={descRef} className="text-gray-400 text-sm leading-relaxed max-w-md">
              Menyelaraskan logika sains data dan intuisi visual guna menghadirkan solusi komunikasi digital yang akurat, komunikatif, dan berdampak luas.
            </p>

            <div ref={btnRef} className="space-y-4 pt-1">
              {/* CTA Buttons */}
              <div className="flex items-center gap-3 flex-wrap">
                <a href="#work" className="btn-primary text-sm">See Portfolio</a>
                <a href="#contact" className="btn-hire text-sm">Hire Me ✦</a>
                <a
                  href="/cv-reza-refka.pdf"
                  download="CV_Reza_Refka_Kurniawan.pdf"
                  className="btn-ghost text-sm flex items-center gap-2"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download CV
                </a>
              </div>

              {/* Visitor Counter */}
              <div>
                <VisitorCounter />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <StatCard target={5}    suffix="+" label="Years in Creative" delay={300} />
              <StatCard target={4}    suffix=""  label="Core Skills"       delay={450} />
              <StatCard target={1000} suffix="+" label="Output Project"    delay={600} />
            </div>
          </div>

          {/* ===== KANAN: Profile Card ===== */}
          <div ref={cardRef}>
            <div
              className="rounded-2xl p-5 space-y-4"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              }}
            >
              <div className="flex items-start gap-4">
                {/* Foto */}
                <div className="relative flex-shrink-0 rounded-2xl overflow-hidden" style={{ width: '110px', height: '150px' }}>
                  <Image
                    src="/images/profile.jpg"
                    fill alt="Reza"
                    className="object-cover object-top"
                    priority sizes="110px"
                  />
                </div>

                <div className="flex-1 py-1 space-y-2">
                  <h2 className="text-lg font-bold text-white">Hai! Saya Reza.</h2>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    <i>Bachelor Of Computer Science | GPA 3.91</i>
                  </p>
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

                  {/* Social links — hanya di card ini */}
                  <div className="flex gap-2 flex-wrap">
                    {[
                      { label: '📸 Instagram', href: '' },
                      { label: '💼 LinkedIn',  href: '' },
                      { label: '✨ Brand',     href: '' },
                    ].map((l) => (
                      l.href ? (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs px-3 py-1.5 rounded-full transition-all duration-200"
                          style={{
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            color: 'rgba(255,255,255,0.8)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(192,57,43,0.6)'
                            e.currentTarget.style.color = 'white'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                            e.currentTarget.style.color = 'rgba(255,255,255,0.8)'
                          }}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <span
                          key={l.label}
                          className="text-xs px-3 py-1.5 rounded-full"
                          style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            color: 'rgba(255,255,255,0.35)',
                            cursor: 'default',
                          }}
                        >
                          {l.label}
                        </span>
                      )
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

              <div className="grid grid-cols-2 gap-2">
                {['Graphic Design', 'Photography', 'Videography', 'Data Science'].map((skill) => (
                  <div
                    key={skill}
                    className="text-sm text-gray-300 py-2.5 px-4 rounded-xl text-center"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.09)',
                    }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
