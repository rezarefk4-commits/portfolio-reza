'use client'

import { useState } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const certs = [
  { id: 1, title: 'Associate Data Scientist',  issuer: 'BNSP INDONESIA', image: '/images/cert1.jpg' },
  { id: 2, title: 'Azure Data Fundamental',   issuer: 'MICROSOFT', image: '/images/cert2.jpg' },
  { id: 3, title: 'Junior Graphic Designer',   issuer: 'BNSP INDONSIA',      image: '/images/cert3.jpg' },
  { id: 4, title: 'Kewirausahaan Digital Dasar',  issuer: 'DISKOMINFO',  image: '/images/cert4.jpg' },
]

export default function Certification() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  
  // Menggunakan hook reveal yang sudah ada untuk animasi masuk
  const titleRef = useScrollReveal(0)
  const listRef  = useScrollReveal(150)

  return (
    // Background bg-black dihapus agar seamless dengan section di atasnya
    <section id="certification" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header — ref ditambahkan untuk animasi masuk */}
        <div ref={titleRef} className="mb-12">
          <span className="badge mb-3 inline-block">Credentials</span>
          <h2 className="text-4xl font-bold text-white tracking-tight">Certifications</h2>
        </div>

        {/* List — overflow-visible agar preview tidak terpotong batas container */}
        <div
          ref={listRef}
          className="rounded-2xl overflow-visible relative" 
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          {certs.map((cert, i) => (
            <div
              key={cert.id}
              onMouseEnter={() => setHoveredId(cert.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative flex items-center justify-between px-8 py-10 cursor-pointer transition-all duration-300"
              style={{
                borderBottom: i < certs.length - 1
                  ? '1px solid rgba(255,255,255,0.06)'
                  : 'none',
                background: hoveredId === cert.id
                  ? 'rgba(255,255,255,0.04)'
                  : 'transparent',
              }}
            >
              {/* Kiri: Teks */}
              <div className="z-10 space-y-1">
                <p
                  className="font-mono text-xs tracking-widest uppercase transition-all duration-400"
                  style={{
                    color: '#c0392b',
                    opacity: hoveredId === cert.id ? 1 : 0,
                    transform: hoveredId === cert.id ? 'translateX(0)' : 'translateX(-8px)',
                    transition: 'opacity 0.4s ease, transform 0.4s ease',
                    fontSize: '10px',
                    letterSpacing: '0.18em',
                  }}
                >
                  {cert.issuer}
                </p>

                <h3
                  className="font-semibold transition-colors duration-300"
                  style={{
                    fontSize: 'clamp(18px, 2.8vw, 26px)',
                    color: hoveredId === cert.id ? 'white' : 'rgba(255,255,255,0.4)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {cert.title}
                </h3>
              </div>

              {/* Kanan: Arrow */}
              <div
                className="flex-shrink-0 transition-all duration-300"
                style={{
                  color: hoveredId === cert.id ? '#c0392b' : 'rgba(255,255,255,0.15)',
                  transform: hoveredId === cert.id ? 'translate(4px, -4px)' : 'translate(0,0)',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>

              {/* Preview Sertifikat — FIXED & OVERFLOW VISIBLE agar portrait panjang tidak terpotong */}
              <div
                className="fixed pointer-events-none z-[100] hidden lg:block"
                style={{
                  top: '50%',
                  right: '12%',
                  opacity: hoveredId === cert.id ? 1 : 0,
                  transform: hoveredId === cert.id
                    ? 'translateY(-50%) perspective(1200px) rotateY(-12deg) rotateX(2deg) scale(1.02)'
                    : 'translateY(-50%) perspective(1200px) rotateY(-12deg) rotateX(2deg) scale(0.95)',
                  transition: 'opacity 0.5s cubic-bezier(0.23,1,0.32,1), transform 0.5s cubic-bezier(0.23,1,0.32,1)',
                }}
              >
                <div
                  className="rounded-xl overflow-visible shadow-2xl"
                  style={{
                    width: 'min(350px, 26vw)', 
                    background: 'rgba(15,15,15,0.85)', 
                    border: '1px solid rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(15px)',
                    boxShadow: '0 60px 120px rgba(0,0,0,0.9)',
                  }}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-auto block object-contain shadow-inner"
                  />
                  
                  {/* Gloss overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
                    }}
                  />

                  {/* Label bawah */}
                  <div
                    className="px-5 py-4 bg-black/60"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <p style={{ color: '#c0392b', fontSize: '9px', letterSpacing: '0.2em', fontFamily: 'monospace', fontWeight: 'bold' }}>
                      {cert.issuer}
                    </p>
                    <p className="text-white/90 font-medium mt-1" style={{ fontSize: '13px' }}>
                      {cert.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}