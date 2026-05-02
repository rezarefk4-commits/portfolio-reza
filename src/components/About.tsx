'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import IDCard3D from './IDCard3D'

export default function About() {
  const cardRef  = useScrollReveal(0)
  const badgeRef = useScrollReveal(150)
  const titleRef = useScrollReveal(250)
  const descRef  = useScrollReveal(350)
  const btnRef   = useScrollReveal(450)

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Kiri: ID Card 3D dengan lanyard */}
          <div ref={cardRef}>
            <IDCard3D />
          </div>

          {/* Kanan: Teks */}
          <div className="space-y-5">
            <span ref={badgeRef} className="badge">About Me</span>

            <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Eksplorasi Tak Terbatas antara <b>Data</b> dan <b>Kreativitas</b>
            </h2>

            <p ref={descRef} className="text-gray-400 leading-relaxed text-sm">
              Berawal dari ketertarikan di Dunia Teknologi hingga Mencapai gelar Sarjana Ilmu Komputer, 
              saya telah mendedikasikan lebih dari lima tahun untuk mendalami ekosistem digital. 
              Sebagai praktisi <b>Creative Intelligence,</b> saya mengintegrasikan analisis data, 
              riset Artificial Intelligence, dan desain multimedia untuk membangun solusi visual 
              yang sistematis, akurat, dan berdampak luas.
            </p>

            <div ref={btnRef} className="flex gap-4 pt-2">
              <a href="#contact" className="btn-primary">Let's Collaborate</a>
              <a
                href="https://instagram.com/shootanddance"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                My Brand
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
