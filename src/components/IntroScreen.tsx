'use client'
import { useEffect, useState } from 'react'

interface IntroProps {
  onComplete?: () => void
}

export default function IntroScreen({ onComplete }: IntroProps) {
  const [visible, setVisible] = useState(true)
  const [active,  setActive]  = useState(false)
  const [isExit,  setIsExit]  = useState(false)

  useEffect(() => {
    // Lebih cepat: 800ms total vs 1500ms sebelumnya
    const t1 = setTimeout(() => setActive(true),  50)
    const t2 = setTimeout(() => setIsExit(true),  750)
    const t3 = setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 1050)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', pointerEvents: 'none',
      opacity: isExit ? 0 : 1,
      transition: 'opacity 0.3s ease-out',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        backdropFilter: isExit ? 'blur(0px)' : 'blur(40px)',
        WebkitBackdropFilter: isExit ? 'blur(0px)' : 'blur(40px)',
        transition: 'backdrop-filter 0.4s ease',
      }} />

      {/* Scan line */}
      <div style={{
        position: 'absolute',
        top: active ? '110%' : '-10%',
        left: 0, width: '100%', height: '1px', zIndex: 1,
        background: 'linear-gradient(90deg, transparent, #c0392b, #ffffff, #c0392b, transparent)',
        boxShadow: '0 0 10px #c0392b',
        transition: 'top 0.9s cubic-bezier(0.4, 0, 0.2, 1)',
      }} />

      {/* Card */}
      <div style={{
        position: 'relative', zIndex: 2,
        width: 'min(280px, 85vw)', padding: '40px 20px',
        borderRadius: '28px', textAlign: 'center', overflow: 'hidden',
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        transform: active ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(20px)',
        opacity: active ? 1 : 0,
        transition: 'all 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.1)',
      }}>
        <h1 style={{
          margin: 0, color: 'white', fontSize: '28px',
          fontWeight: 200, letterSpacing: '0.4em', textTransform: 'uppercase',
        }}>
          Hi<span style={{ color: '#c0392b', fontWeight: 900 }}>.</span>
        </h1>
        <p style={{
          margin: '4px 0 28px', color: 'rgba(255,255,255,0.35)',
          fontSize: '9px', letterSpacing: '0.6em', textTransform: 'uppercase',
        }}>
          Welcome
        </p>
        <div style={{
          width: '70px', margin: '0 auto', height: '1px',
          background: 'rgba(255,255,255,0.1)', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', background: 'white',
            width: active ? '100%' : '0%',
            transition: 'width 0.75s cubic-bezier(0.65, 0, 0.35, 1) 0.05s',
            boxShadow: '0 0 5px white',
          }} />
        </div>
        <div style={{
          marginTop: '12px', fontSize: '7px',
          color: 'rgba(255,255,255,0.25)', fontFamily: 'monospace', letterSpacing: '0.4em',
        }}>
          {active ? 'SYSTEM_READY' : 'LOADING'}
        </div>
      </div>
    </div>
  )
}
