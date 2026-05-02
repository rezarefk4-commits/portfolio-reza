'use client'

import { useEffect, useState } from 'react'

export default function VisitorCounter() {
  const [count,   setCount]   = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      try {
        // Catat kunjungan — pakai sessionStorage supaya 1 tab = 1 kunjungan
        if (!sessionStorage.getItem('visited')) {
          await fetch('/api/visitors', { method: 'POST' })
          sessionStorage.setItem('visited', '1')
        }

        // Ambil total visitor hari ini
        const res  = await fetch('/api/visitors')
        const data = await res.json()
        setCount(data.count)
      } catch {
        setCount(null)
      } finally {
        setLoading(false)
      }
    }

    init()

    // Refresh setiap 60 detik
    const interval = setInterval(async () => {
      try {
        const res  = await fetch('/api/visitors')
        const data = await res.json()
        setCount(data.count)
      } catch {}
    }, 60_000)

    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.2)', animation: 'pulse 1s infinite' }}
        />
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>
          Loading...
        </span>
      </div>
    )
  }

  if (count === null) return null

  return (
    <>
      <style>{`
        @keyframes live-blink {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.3; }
        }
      `}</style>

      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {/* Dot hijau berkedip */}
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{
            background: '#22c55e',
            boxShadow: '0 0 6px #22c55e',
            animation: 'live-blink 2s ease-in-out infinite',
          }}
        />
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
          <span style={{ color: 'white', fontWeight: 600 }}>{count.toLocaleString()}</span>
          {' '} Kunjungan Hari Ini
        </span>
      </div>
    </>
  )
}
