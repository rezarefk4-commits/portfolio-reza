'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'

// Definisikan tipe secara eksplisit di luar
type Service = {
  title: string
  desc: string
}

const services: Service[] = [
  {
    title: 'Graphic Design',
    desc: 'Poster, feed campaign, layouting, dan desain visual yang konsisten & siap publikasi.',
  },
  {
    title: 'Photography',
    desc: 'Dokumentasi event, potret, dan kebutuhan visual brand dengan mood yang kuat.',
  },
  {
    title: 'Videography & Editing',
    desc: 'Produksi video, trailer, dokumentasi, dan editing cinematic untuk berbagai kebutuhan.',
  },
]

// Pakai tipe Service yang sudah didefinisikan di atas
function ServiceCard({ service, delay }: { service: Service; delay: number }) {
  const ref = useScrollReveal(delay)
  return (
    <div
      ref={ref}
      className="card p-6 flex flex-col justify-between gap-6 hover:border-gray-600 transition-all duration-200"
    >
      <div>
        <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
      </div>
      <a
        href="#work"
        className="inline-flex items-center gap-1 text-sm text-white border border-gray-700 rounded-full px-4 py-2 hover:border-gray-400 transition-colors w-fit"
      >
        View Work →
      </a>
    </div>
  )
}

export default function Services() {
  const titleRef = useScrollReveal(0)
  const headRef  = useScrollReveal(100)

  return (
    <section id="services" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">

        <span ref={titleRef} className="badge mb-6 inline-block">Services</span>

        <h2 ref={headRef} className="text-4xl md:text-5xl font-bold text-white mb-12">
          The Right Visual Solutions<br />for Your Needs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <ServiceCard
              key={s.title}
              service={s}
              delay={i * 150}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
