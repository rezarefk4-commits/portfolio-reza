'use client'
import { useState, useEffect, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'

// ─────────────────────────────────────────────────────────────────
// TIPE
// ─────────────────────────────────────────────────────────────────
export type MediaItem = {
  label:    string
  driveUrl: string
}

export type Work = {
  cat:       string
  title:     string
  desc:      string
  tags:      string[]
  folder?:   string
  mediaType: 'video' | 'image' | 'gallery' | 'pdf' | 'demo'
  driveUrl?: string
  items?:    MediaItem[]
  demoUrl?:  string
  demoLabel?: string
  thumb:     string
}

// ─────────────────────────────────────────────────────────────────
// HELPER
// ─────────────────────────────────────────────────────────────────
export function driveDirect(url: string): string {
  if (!url) return ''
  const match = url.match(/(?:\/d\/|id=|file\/d\/)([a-zA-Z0-9_-]+)/)
  if (match?.[1]) return `https://lh3.googleusercontent.com/d/${match[1]}`
  return url
}

function driveEmbed(url: string): string {
  if (!url) return ''
  if (url.includes('youtube.com/watch')) {
    const id = url.split('v=')[1]?.split('&')[0]
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0`
  }
  if (url.includes('/preview') || url.includes('/embed')) return url
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/)
  if (match) return `https://drive.google.com/file/d/${match[1]}/preview?autoplay=1`
  return url
}

function isVideoUrl(url: string): boolean {
  if (!url) return false
  if (url.includes('youtube.com') || url.includes('youtu.be')) return true
  if (url.match(/\.(jpg|jpeg|png|webp|gif)$/i)) return false
  return true // default Drive = video
}

// ─────────────────────────────────────────────────────────────────
// KATEGORI & DATA
// ─────────────────────────────────────────────────────────────────
export const categories = [
  'All Projects',
  'Content Editing', 'Poster', 'Bumper Event', 'Tutorial',
  'Logo Design', 'UI/UX', 'Social Media Feed', 'Project Website',
  'Project Data', 'App Mobile', 'Machine Learning',
]

export const works: Work[] = [
  {
    cat:       'Content Editing',
    title:     'Editing Content RIJAL DJAMAL',
    desc:      'Kumpulan konten edukasi dan motivasi dari Content Creator Kak Rijal Djamal yang dibalut dengan Visual Estetika.',
    tags:      ['Content', 'Editing', 'Social Media'],
    mediaType: 'gallery',
    thumb:     'https://drive.google.com/file/d/1iLl6j5U6Stdd_XVdZFGw_jQ_85MBfAsd/view?usp=sharing',
    items: [
      { label: 'Bisnis Parfum, Bisnis yang Menjanjikan?',  driveUrl: 'https://drive.google.com/file/d/1CX1oHBqG1tDVyK1tXo7mez2gCQL6YwpT/view?usp=sharing' },
      { label: 'Gambaran Digital di Tahun 2026!',          driveUrl: 'https://drive.google.com/file/d/1lbsLbcAamjcIYSfKb84BC1BEneDZ44iK/view?usp=sharing' },
      { label: 'Highlight Kegiatan #1',                    driveUrl: 'https://drive.google.com/file/d/1SdcfSSpic9b3--8l04egek-5swXauuHz/view?usp=sharing' },
      { label: 'Agama Media Sosial?!',                     driveUrl: 'https://drive.google.com/file/d/1H9SP5G6mbhh3ZG-8TVHi7g7G5-GVJoND/view?usp=sharing' },
      { label: 'Motivasi dan Budaya',                      driveUrl: 'https://drive.google.com/file/d/1hwk8xLKfj1TQw_XcQ_0OD1-7ydZGc7Os/view?usp=sharing' },
      { label: 'Perempuan Susah Dimengerti?',              driveUrl: 'https://drive.google.com/file/d/1C4cnNo9QIk1iieJLyJbszafmiEvc2I4p/view?usp=sharing' },
    ],
  },
  {
    cat:       'Bumper Event',
    title:     'Bumper Event Dialog Refleksi Bupati Takalar 2025',
    desc:      'Visual yang ditampilkan pada acara pembukaan Event Dialog Refleksi Bupati Takalar pada tahun 2025 di Baruga Panrannuakku, Kota Takalar.',
    tags:      ['Editing', 'Bumper', 'Event'],
    mediaType: 'gallery',
    thumb:     'https://drive.google.com/file/d/1VKR97FceDObGfw6uojuy5ViPNzMNI9G2/view?usp=sharing',
    items: [
      { label: 'Bumper Pra-Opening', driveUrl: 'https://drive.google.com/file/d/1eMh1EyjiGXHCVsvHTG_CHUP1A7Xk0Nmf/view?usp=sharing' },
      { label: 'Bumper Opening',     driveUrl: 'https://drive.google.com/file/d/1OK7Mr-tNKKM0Br6iwaNlAV9wqrdfFZe0/view?usp=sharing' },
      { label: 'Bumper Utama',       driveUrl: 'https://drive.google.com/file/d/1e7TWi2BvdwobxLcvlevS6t0HTxXBxsmK/view?usp=sharing' },
    ],
  },
  {
    cat:       'Social Media Feed',
    title:     'Feed Social Media Bone Terkini',
    desc:      'Beberapa postingan yang kami desain untuk keperluan Sosial Media Bone Terkini, salah satu platform media informasi terbesar di Kabupaten Bone.',
    tags:      ['Sosial Media', 'Feed', 'Desain Grafis'],
    mediaType: 'gallery',
    thumb:     'https://drive.google.com/file/d/183YHbBki17SU84huimWk5YQPdr9Lqc5I/view?usp=sharing',
    items: [
      { label: 'Selamat Hari Raya Idul Fitri 1447 H',          driveUrl: 'https://drive.google.com/file/d/1As2_bvUquOsTHtF6wicSkNvTFBcsd81a/view?usp=sharing' },
      { label: 'Informasi Penyeberangan',                       driveUrl: 'https://drive.google.com/file/d/1WUc7YiOSwQBkKIw1zSYKjwazDBUE0UO1/view?usp=sharing' },
      { label: 'Selamat Hari Kartini',                          driveUrl: 'https://drive.google.com/file/d/1sEMMpP0MXH3vkXMYLpU8P31iNsZJ-4aZ/view?usp=sharing' },
      { label: 'Selamat Ulang Tahun Menteri Pertanian',         driveUrl: 'https://drive.google.com/file/d/17iq0u1fgEq05WTrX4493LZBVSEoCd4pM/view?usp=sharing' },
      { label: 'Selamat Hardiknas 2026',                        driveUrl: 'https://drive.google.com/file/d/1LGs6MClav-XdESUPBG-LBnVU7eWvYkao/view?usp=sharing' },
    ],
  },
  {
    cat:       'Poster',
    title:     'Design Poster',
    desc:      'Beberapa desain poster random yang pernah kami buat, berdasarkan referensi dari desain yang ada dan hasil khayalan di atas jam 12 malam.',
    tags:      ['Editing', 'Desain Grafis', 'Research'],
    mediaType: 'gallery',
    thumb:     'https://drive.google.com/file/d/1jY6wX7tlZO-e9Jcso8daacZzroSPP1Qn/view?usp=sharing',
    items: [
      { label: 'Ucapan Selamat Wisuda', driveUrl: 'https://drive.google.com/file/d/1jY6wX7tlZO-e9Jcso8daacZzroSPP1Qn/view?usp=sharing' },
    ],
  },
  {
    cat:       'Logo Design',
    title:     'Brand Guideline Logo Bone Terkini',
    desc:      'Pernah terlibat dalam sayembara logo Bone Terkini, dimana kami juga merancang panduan penggunaan logo agar sesuai standar pada umumnya.',
    tags:      ['Logo Design', 'Branding', 'Social Media'],
    mediaType: 'pdf',
    driveUrl:  'https://drive.google.com/file/d/1BVLzE4ga8H7gRvb3K3n33SScDVg649H2/view?usp=sharing',
    thumb:     'https://drive.google.com/file/d/1pKcxzGs-vycQrVbeVLWnukX5IVuJSt9P/view?usp=sharing',
  },
]

// ─────────────────────────────────────────────────────────────────
// MODAL dengan Next/Prev
// ─────────────────────────────────────────────────────────────────
function Modal({
  work,
  allWorks,
  workIndex,
  onClose,
  onPrevWork,
  onNextWork,
}: {
  work: Work
  allWorks: Work[]
  workIndex: number
  onClose: () => void
  onPrevWork: () => void
  onNextWork: () => void
}) {
  const [activeIndex, setActiveIndex] = useState(0)

  // Reset item index saat karya berganti
  useEffect(() => { setActiveIndex(0) }, [work])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft')  handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [work, activeIndex])

  const items = work.items && work.items.length > 0
    ? work.items
    : [{ label: 'Main Content', driveUrl: work.driveUrl ?? '' }]

  const activeUrl  = items[activeIndex]?.driveUrl ?? ''
  const isVideo    = work.mediaType === 'video' || (work.mediaType === 'gallery' && isVideoUrl(activeUrl))
  const isPdf      = work.mediaType === 'pdf'
  const isImage    = work.mediaType === 'image' || (work.mediaType === 'gallery' && !isVideoUrl(activeUrl) && !isPdf)
  const isGallery  = work.mediaType === 'gallery'
  const isDemo     = work.mediaType === 'demo'

  // Next/Prev ITEM dalam karya
  const handlePrev = () => {
    if (activeIndex > 0) setActiveIndex(i => i - 1)
    else if (workIndex > 0) onPrevWork()
  }
  const handleNext = () => {
    if (activeIndex < items.length - 1) setActiveIndex(i => i + 1)
    else if (workIndex < allWorks.length - 1) onNextWork()
  }

  const hasPrev = activeIndex > 0 || workIndex > 0
  const hasNext = activeIndex < items.length - 1 || workIndex < allWorks.length - 1

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.94)', backdropFilter: 'blur(18px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full rounded-3xl overflow-hidden flex flex-col"
        style={{
          maxWidth:   '900px',
          maxHeight:  '92vh',
          background: 'rgba(10,10,10,0.99)',
          border:     '1px solid rgba(255,255,255,0.09)',
          boxShadow:  '0 40px 80px rgba(0,0,0,0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-6 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
        >
          <div className="flex-1 min-w-0 pr-4">
            <p className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: '#c0392b' }}>
              {work.cat}
            </p>
            <h3 className="text-white font-bold text-sm md:text-base leading-snug truncate">{work.title}</h3>
            {items.length > 1 && (
              <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                {items[activeIndex]?.label} · {activeIndex + 1}/{items.length}
              </p>
            )}
          </div>

          {/* Nav karya: prev/next work */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={(e) => { e.stopPropagation(); onPrevWork() }}
              disabled={workIndex === 0}
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all disabled:opacity-20"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}
              title="Karya sebelumnya"
            >←</button>
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
              {workIndex + 1}/{allWorks.length}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); onNextWork() }}
              disabled={workIndex === allWorks.length - 1}
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all disabled:opacity-20"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}
              title="Karya berikutnya"
            >→</button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm ml-1 transition-all"
              style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}
            >✕</button>
          </div>
        </div>

        {/* ── Media ── */}
        <div className="flex-1 overflow-y-auto">

          {/* VIDEO */}
          {(isVideo && !isPdf && !isDemo) && activeUrl && (
            <div style={{ aspectRatio: '16/9', background: '#000', width: '100%' }}>
              <iframe
                key={activeUrl}
                src={driveEmbed(activeUrl)}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          )}

          {/* IMAGE */}
          {(isImage && !isPdf && !isDemo && !isVideo) && activeUrl && (
            <div className="flex items-center justify-center p-4 relative" style={{ background: '#080808', minHeight: '300px' }}>
              <img
                src={driveDirect(activeUrl)}
                alt={work.title}
                className="max-w-full rounded-xl"
                style={{ maxHeight: '65vh', objectFit: 'contain' }}
              />
            </div>
          )}

          {/* GALLERY IMAGE */}
          {isGallery && !isVideoUrl(activeUrl) && activeUrl && (
            <div className="flex items-center justify-center p-4 relative" style={{ background: '#080808', minHeight: '300px' }}>
              <img
                src={driveDirect(activeUrl)}
                alt={items[activeIndex]?.label}
                className="max-w-full rounded-xl"
                style={{ maxHeight: '65vh', objectFit: 'contain' }}
              />
            </div>
          )}

          {/* GALLERY VIDEO */}
          {isGallery && isVideoUrl(activeUrl) && activeUrl && (
            <div style={{ aspectRatio: '16/9', background: '#000' }}>
              <iframe
                key={activeUrl}
                src={driveEmbed(activeUrl)}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          )}

          {/* PDF */}
          {isPdf && activeUrl && (
            <div style={{ height: '65vh' }}>
              <iframe src={driveEmbed(activeUrl)} className="w-full h-full" title={work.title} />
            </div>
          )}

          {/* DEMO */}
          {isDemo && work.demoUrl && (
            <div className="flex flex-col items-center justify-center gap-6 py-16">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                style={{ background: 'rgba(192,57,43,0.15)', border: '1px solid rgba(192,57,43,0.3)' }}>🔗</div>
              <p className="text-gray-400 text-sm">{work.desc}</p>
              <a href={work.demoUrl} target="_blank" rel="noreferrer"
                className="px-6 py-3 rounded-full font-bold text-sm text-white"
                style={{ background: '#c0392b' }}>
                {work.demoLabel ?? 'Buka Demo'} ↗
              </a>
            </div>
          )}

          {/* ── Item list (navigasi dalam 1 karya) ── */}
          {items.length > 1 && (
            <div className="px-5 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-[9px] font-mono mb-2 uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.2)' }}>
                FILE DALAM KARYA INI
              </p>
              <div className="flex gap-2 flex-wrap">
                {items.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className="px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition-all border"
                    style={{
                      background:  i === activeIndex ? 'rgba(192,57,43,0.2)' : 'rgba(255,255,255,0.03)',
                      borderColor: i === activeIndex ? 'rgba(192,57,43,0.5)' : 'rgba(255,255,255,0.08)',
                      color:       i === activeIndex ? 'white' : 'rgba(255,255,255,0.4)',
                    }}
                  >
                    {i + 1}. {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Footer ── */}
          <div className="px-6 py-5 space-y-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>
            <p className="text-gray-400 text-sm leading-relaxed">{work.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {work.tags.map((t) => (
                <span key={t} className="text-[10px] px-3 py-1 rounded-full uppercase tracking-wide"
                  style={{ background: 'rgba(192,57,43,0.12)', border: '1px solid rgba(192,57,43,0.25)', color: 'rgba(255,180,160,0.85)' }}>
                  {t}
                </span>
              ))}
            </div>
            {activeUrl && !isDemo && (
              <a href={activeUrl} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs transition-colors"
                style={{ color: 'rgba(192,57,43,0.6)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#c0392b'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(192,57,43,0.6)'}
              >
                Buka di Google Drive ↗
              </a>
            )}
          </div>
        </div>

        {/* ── Tombol Next/Prev BESAR di kiri-kanan ── */}
        {hasPrev && (
          <button
            onClick={(e) => { e.stopPropagation(); handlePrev() }}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white z-10 transition-all"
            style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(192,57,43,0.8)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.7)'}
            title="Sebelumnya (←)"
          >‹</button>
        )}
        {hasNext && (
          <button
            onClick={(e) => { e.stopPropagation(); handleNext() }}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white z-10 transition-all"
            style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(192,57,43,0.8)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.7)'}
            title="Berikutnya (→)"
          >›</button>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// WORK CARD
// ─────────────────────────────────────────────────────────────────
function WorkCard({ work, delay, onClick }: { work: Work; delay: number; onClick: () => void }) {
  const ref  = useScrollReveal(delay)
  const icon = { video:'🎬', image:'🖼️', gallery:'📸', pdf:'📄', demo:'🔗' }[work.mediaType]
  const count = work.items?.length

  return (
    <div
      ref={ref}
      onClick={onClick}
      className="overflow-hidden cursor-pointer group rounded-2xl border transition-all duration-500"
      style={{
        background:  'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(192,57,43,0.45)'
        e.currentTarget.style.transform   = 'translateY(-4px)'
        e.currentTarget.style.boxShadow   = '0 16px 40px rgba(0,0,0,0.4)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.transform   = 'translateY(0)'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      {/* Thumbnail */}
      <div className="h-48 relative overflow-hidden bg-gray-900">
        <img
          src={driveDirect(work.thumb)}
          alt={work.title}
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all" style={{ background: 'rgba(0,0,0,0.45)' }}>
          <div className="w-13 h-13 rounded-full flex items-center justify-center text-white"
            style={{ background: 'rgba(192,57,43,0.92)', boxShadow: '0 0 28px rgba(192,57,43,0.6)', width: 52, height: 52 }}>
            {work.mediaType === 'video' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><polygon points="6,3 20,12 6,21"/></svg>
            ) : work.mediaType === 'demo' ? (
              <span className="text-lg">↗</span>
            ) : (
              <span className="text-lg">👁</span>
            )}
          </div>
        </div>
        {/* Badge */}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          <span className="text-[9px] px-2 py-0.5 rounded-full font-mono uppercase"
            style={{ background: 'rgba(0,0,0,0.72)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(4px)' }}>
            {icon} {work.mediaType}
          </span>
          {count && count > 1 && (
            <span className="text-[9px] px-2 py-0.5 rounded-full font-mono" style={{ background: 'rgba(192,57,43,0.85)', color: 'white' }}>
              {count} file
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="text-[9px] font-mono uppercase tracking-widest mb-1.5" style={{ color: '#c0392b' }}>{work.cat}</p>
        <h3 className="text-white font-bold text-sm mb-1.5 group-hover:text-red-400 transition-colors leading-snug line-clamp-2">{work.title}</h3>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{work.desc}</p>
        <div className="flex flex-wrap gap-1 mt-3">
          {work.tags.slice(0, 3).map(t => (
            <span key={t} className="text-[9px] px-2 py-0.5 rounded-full uppercase"
              style={{ border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.28)' }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// MAIN — default tampilkan semua, filter sebagai shortcut
// ─────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [active,        setActive]        = useState('All Projects')
  const [search,        setSearch]        = useState('')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const titleRef  = useScrollReveal(0)
  const filterRef = useScrollReveal(80)
  const searchRef = useScrollReveal(120)

  // Filter: All Projects → semua tampil
  const filtered = works.filter(w =>
    (active === 'All Projects' || w.cat === active) &&
    (search === '' || w.title.toLowerCase().includes(search.toLowerCase()))
  )

  const selectedWork = selectedIndex !== null ? filtered[selectedIndex] : null

  // Expose setActive untuk Featured → navigasi langsung ke kategori
  useEffect(() => {
    const handler = (e: CustomEvent) => {
      const cat = e.detail?.cat
      if (cat) {
        setActive(cat)
        setTimeout(() => {
          document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
    window.addEventListener('portfolio-filter' as any, handler)
    return () => window.removeEventListener('portfolio-filter' as any, handler)
  }, [])

  return (
    <>
      <section id="portfolio" className="py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <span ref={titleRef} className="badge mb-6 inline-block">Portfolio</span>
          <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">All Works Gallery</h2>
          <p className="text-gray-500 text-sm mb-10">
            Semua karya ditampilkan. Gunakan filter kategori atau pencarian untuk mempersempit.
          </p>

          {/* Filter */}
          <div ref={filterRef} className="flex flex-wrap gap-2 mb-6">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="px-4 py-2 rounded-full text-xs font-medium border transition-all duration-200"
                style={{
                  background:  active === cat ? 'white'                 : 'rgba(255,255,255,0.04)',
                  color:       active === cat ? '#0a0a0a'               : 'rgba(255,255,255,0.45)',
                  borderColor: active === cat ? 'white'                 : 'rgba(255,255,255,0.10)',
                }}
              >
                {cat}
                {cat === 'All Projects' && (
                  <span className="ml-1.5 text-[9px] opacity-60">({works.length})</span>
                )}
              </button>
            ))}
          </div>

          {/* Search */}
          <div ref={searchRef} className="mb-10">
            <input
              type="text"
              placeholder="Cari karya..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-80 px-5 py-2.5 rounded-2xl text-sm text-white placeholder-gray-600 outline-none transition-all"
              style={{
                background:  'rgba(255,255,255,0.05)',
                border:      '1px solid rgba(255,255,255,0.10)',
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'rgba(192,57,43,0.5)'}
              onBlur={(e)  => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'}
            />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.length === 0 ? (
              <p className="text-gray-600 col-span-3 text-center py-20">Tidak ada karya ditemukan.</p>
            ) : (
              filtered.map((w, i) => (
                <WorkCard key={i} work={w} delay={i * 80} onClick={() => setSelectedIndex(i)} />
              ))
            )}
          </div>
        </div>
      </section>

      {selectedWork && selectedIndex !== null && (
        <Modal
          work={selectedWork}
          allWorks={filtered}
          workIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onPrevWork={() => setSelectedIndex(i => Math.max(0, (i ?? 0) - 1))}
          onNextWork={() => setSelectedIndex(i => Math.min(filtered.length - 1, (i ?? 0) + 1))}
        />
      )}
    </>
  )
}
