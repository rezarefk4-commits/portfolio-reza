'use client'
import { useEffect, useRef, useState } from 'react'

export default function CursorGlow() {
  const glowRef  = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Hanya aktif di desktop
    if (window.innerWidth < 768) return
    setShow(true)

    let x = 0, y = 0
    let cx = 0, cy = 0
    let rafId: number

    const onMove = (e: MouseEvent) => { x = e.clientX; y = e.clientY }
    window.addEventListener('mousemove', onMove, { passive: true })

    const tick = () => {
      // Lerp — smooth follow
      cx += (x - cx) * 0.08
      cy += (y - cy) * 0.08
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${cx - 300}px, ${cy - 300}px)`
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  if (!show) return null

  return (
    <div
      ref={glowRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        pointerEvents: 'none',
        zIndex: 9,
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(192,57,43,0.12) 0%, rgba(139,26,26,0.04) 50%, transparent 70%)',
        willChange: 'transform',
      }}
    />
  )
}
