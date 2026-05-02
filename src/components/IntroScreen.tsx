'use client'

import { useEffect, useState } from 'react'

// Menambahkan interface props untuk callback onComplete
interface IntroProps {
  onComplete?: () => void;
}

export default function UltimateGlassIntro({ onComplete }: IntroProps) {
  const [visible, setVisible] = useState(true)
  const [active, setActive] = useState(false)
  const [isExit, setIsExit] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setActive(true), 50)
    const t2 = setTimeout(() => setIsExit(true), 1100)
    const t3 = setTimeout(() => {
      setVisible(false)
      // Memanggil fungsi callback saat intro selesai
      if (onComplete) onComplete()
    }, 1500)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      pointerEvents: 'none',
      opacity: isExit ? 0 : 1,
      transition: 'opacity 0.4s ease-out',
    }}>
      
      {/* 1. Global Blur Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: isExit ? 'blur(0px)' : 'blur(50px)',
        WebkitBackdropFilter: isExit ? 'blur(0px)' : 'blur(50px)',
        transition: 'backdrop-filter 0.6s ease',
      }} />

      {/* 2. Global Thin Scan Line (Latar Belakang) */}
      <div style={{
        position: 'absolute',
        top: active ? '110%' : '-10%', 
        left: 0,
        width: '100%',
        height: '1px',
        zIndex: 1,
        background: 'linear-gradient(90deg, transparent, #c0392b, #ffffff, #c0392b, transparent)',
        boxShadow: '0 0 10px #c0392b',
        transition: 'top 1.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }} />

      {/* 3. Animated Glass Card */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        width: 'min(320px, 85vw)',
        padding: '50px 20px',
        borderRadius: '35px',
        textAlign: 'center',
        overflow: 'hidden', // Untuk memotong animasi shine internal

        // Estetika Kaca
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        
        // Animasi Masuk: Scale & Floating
        // Menggunakan cubic-bezier overshoot untuk kesan "Spring/Elastic"
        transform: active 
          ? 'scale(1) translateY(0)' 
          : 'scale(0.8) translateY(30px)',
        opacity: active ? 1 : 0,
        transition: 'all 0.9s cubic-bezier(0.175, 0.885, 0.32, 1.15)',
        boxShadow: active ? '0 30px 60px rgba(0,0,0,0.4)' : '0 0 0 rgba(0,0,0,0)',
      }}>

        {/* Internal Card Shine (Kilatan di dalam kartu) */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: active ? '200%' : '-100%',
          width: '50%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
          transform: 'skewX(-20deg)',
          transition: 'left 1.2s ease-in-out 0.2s',
        }} />

        <h1 style={{
          margin: 0,
          color: 'white',
          fontSize: '32px',
          fontWeight: 200,
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          // Animasi teks sedikit membesar saat muncul
          transform: active ? 'scale(1)' : 'scale(0.9)',
          transition: 'transform 1s ease-out 0.1s'
        }}>
          Hi<span style={{ color: '#c0392b', fontWeight: 900 }}>.</span>
        </h1>

        <p style={{
          margin: '5px 0 35px',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '10px',
          letterSpacing: '0.6em',
          textTransform: 'uppercase',
        }}>
          Welcome
        </p>

        {/* Precise Loading Bar */}
        <div style={{
          width: '80px',
          margin: '0 auto',
          height: '1px',
          background: 'rgba(255,255,255,0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            background: 'white',
            width: active ? '100%' : '0%',
            transition: 'width 1s cubic-bezier(0.65, 0, 0.35, 1) 0.1s',
            boxShadow: '0 0 5px white'
          }} />
        </div>

        <div style={{
          marginTop: '15px',
          fontSize: '7px',
          color: 'rgba(255,255,255,0.3)',
          fontFamily: 'monospace',
          letterSpacing: '0.4em',
        }}>
          {active ? 'SYSTEM_READY' : 'SCANNING'}
        </div>
      </div>

      {/* Decorative Corner Lines (Opsional, menambah kesan Pro) */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity: active && !isExit ? 0.3 : 0,
        transition: 'opacity 0.5s ease',
      }}>
        {/* Sudut-sudut dekoratif yang tipis */}
        <div style={{ position: 'absolute', top: '10%', left: '10%', width: '20px', height: '20px', borderTop: '1px solid white', borderLeft: '1px solid white' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '20px', height: '20px', borderBottom: '1px solid white', borderRight: '1px solid white' }} />
      </div>

    </div>
  )
}