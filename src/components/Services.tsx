'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'

type Service = {
  icon:  string
  title: string
  desc:  string
  tags:  string[]
}

const services: Service[] = [
  {
    icon:  '🎨',
    title: 'Graphic Design & Visual',
    desc:  'Poster, feed sosial media, brand guideline, logo design, dan layouting visual yang konsisten, estetik, dan siap publikasi.',
    tags:  ['Poster', 'Social Media Feed', 'Logo', 'Branding'],
  },
  {
    icon:  '🎬',
    title: 'Videography & Editing',
    desc:  'Produksi video, bumper event, content editing cinematic, dan short video untuk kebutuhan konten kreator maupun event profesional.',
    tags:  ['Content Editing', 'Bumper Event', 'Short Video'],
  },
  {
    icon:  '📊',
    title: 'Data Science & Analytics',
    desc:  'Analisis data, visualisasi informasi, machine learning, dan pengembangan dashboard interaktif untuk insight berbasis data yang akurat.',
    tags:  ['Data Analysis', 'Machine Learning', 'Dashboard', 'Python'],
  },
]

function ServiceCard({ service, delay }: { service: Service; delay: number }) {
  const ref = useScrollReveal(delay)
  return (
    <div
      ref={ref}
      className="card p-6 flex flex-col justify-between gap-5"
      style={{ transition: 'border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(192,57,43,0.35)'
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.3)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div>
        <div className="text-2xl mb-4">{service.icon}</div>
        <h3 className="text-base font-bold text-white mb-2">{service.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {service.tags.map(tag => (
          <span
            key={tag}
            className="text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wide"
            style={{
              background: 'rgba(192,57,43,0.10)',
              border: '1px solid rgba(192,57,43,0.22)',
              color: 'rgba(255,180,160,0.8)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href="#work"
        className="inline-flex items-center gap-1 text-sm text-white border border-gray-700 rounded-full px-4 py-2 w-fit transition-colors duration-200"
        style={{ fontSize: '12px' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'rgba(192,57,43,0.5)'
          e.currentTarget.style.color = 'white'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
          e.currentTarget.style.color = 'rgba(255,255,255,0.8)'
        }}
      >
        Lihat Karya →
      </a>
    </div>
  )
}

export default function Services() {
  const titleRef = useScrollReveal(0)
  const headRef  = useScrollReveal(100)

  return (
    <section id="services" className="py-14 relative z-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <span ref={titleRef} className="badge mb-5 inline-block">Services</span>
        <h2 ref={headRef} className="text-3xl md:text-4xl font-bold text-white mb-10">
          Solusi Visual & Data<br />yang Tepat untuk Kamu
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  )
}
