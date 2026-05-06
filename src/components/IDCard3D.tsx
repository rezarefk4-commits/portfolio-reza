'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'

export default function IDCard3D() {
  const canvasRef   = useRef<HTMLCanvasElement>(null)
  const cardRef     = useRef<HTMLDivElement>(null)
  const wrapRef     = useRef<HTMLDivElement>(null)
  const [hovered,   setHovered]   = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile,  setIsMobile]  = useState(false)

  // Detect mobile — matikan physics & canvas di HP
  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  // Semua state fisika dalam satu ref
  const phy = useRef({
    rotX: -4, rotY: 0,
    velX: 0,  velY: 0,
    angle: 0, angleVel: 0,
    mouseInCard: false,
    mx: 0, my: 0,
    pullY: 0, pullVY: 0,
    lanyardDragging: false,
    lanyardMouseY: 0,
    cardDropY: 0,
  })

  // IntersectionObserver — animasi masuk
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.15 }
    )
    if (wrapRef.current) observer.observe(wrapRef.current)
    return () => observer.disconnect()
  }, [])

  // ── SINGLE RAF LOOP: canvas draw + physics dalam 1 loop ──
  useEffect(() => {
    if (isMobile) return // skip semua animasi di mobile

    const canvas = canvasRef.current
    const wrap   = wrapRef.current
    const card   = cardRef.current
    if (!canvas || !wrap || !card) return

    const resize = () => {
      canvas.width  = wrap.clientWidth
      canvas.height = wrap.clientHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    let animId: number
    let textOffset = 0

    const tick = () => {
      const p = phy.current

      // ── Physics ──
      if (p.lanyardDragging) {
        const wrapRect = wrap.getBoundingClientRect()
        const cardRect = card.getBoundingClientRect()
        const naturalMid = (14 + (cardRect.top - wrapRect.top)) / 2
        const target = Math.max(0, p.lanyardMouseY - naturalMid)
        p.pullY  = target * 0.85
        p.pullVY = 0
      } else {
        p.pullVY += -p.pullY * 0.18 + -p.pullVY * 0.28
        p.pullY  += p.pullVY
        p.cardDropY = p.pullY * 0.35
      }

      const time = Date.now() * 0.002
      const idleX = Math.sin(time) * 1.5
      const idleY = Math.cos(time * 0.8) * 1.2

      if (p.mouseInCard) {
        p.velX += ((-p.my * 15) - p.rotX) * 0.09
        p.velY += (( p.mx * 15) - p.rotY) * 0.09
        p.velX *= 0.72; p.velY *= 0.72
        p.rotX += p.velX; p.rotY += p.velY
      } else {
        p.velX += ((-4 + idleY) - p.rotX) * 0.045
        p.velY += (idleX - p.rotY) * 0.045
        p.velX *= 0.80; p.velY *= 0.80
        p.rotX += p.velX; p.rotY += p.velY
        p.angleVel += -p.angle * 0.055 + Math.sin(time * 0.5) * 0.001
        p.angleVel *= 0.90
        p.angle    += p.angleVel
      }

      card.style.transform = `
        translateY(${p.cardDropY}px)
        rotate(${p.angle * (180 / Math.PI)}deg)
        perspective(1000px)
        rotateX(${p.rotX}deg)
        rotateY(${p.rotY}deg)
      `

      // ── Canvas (lanyard) ──
      const ctx = canvas.getContext('2d')
      if (!ctx) { animId = requestAnimationFrame(tick); return }

      const W = canvas.width
      const H = canvas.height
      ctx.clearRect(0, 0, W, H)

      const wrapRect = wrap.getBoundingClientRect()
      const cardRect = card.getBoundingClientRect()
      const cx = cardRect.left - wrapRect.left + cardRect.width / 2
      const cy = cardRect.top  - wrapRect.top
      const ax = W / 2
      const ay = 14
      const midX = (ax + cx) / 2
      const midY = (ay + cy) / 2 + p.pullY

      const drawLanyard = (offsetX: number, color: string, width: number, alpha: number) => {
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.moveTo(ax + offsetX, ay)
        ctx.quadraticCurveTo(ax + offsetX + (midX - ax) * 0.5, midY - 20, midX + offsetX, midY)
        ctx.quadraticCurveTo(midX + offsetX + (cx - midX) * 0.5, midY + 20, cx + offsetX, cy)
        ctx.strokeStyle = color
        ctx.lineWidth   = width
        ctx.lineCap     = 'round'
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      drawLanyard(4, 'rgba(0,0,0,0.6)', 22, 0.4)
      drawLanyard(0, '#5a0c0c', 20, 1)
      drawLanyard(0, '#8b1a1a', 16, 1)
      drawLanyard(0, 'rgba(255,255,255,0.05)', 8, 1)

      // Teks di lanyard (ringan — setiap 2 frame)
      textOffset = (textOffset + 0.35) % 200

      // Anchor hook
      ctx.save()
      ctx.translate(cx, cy - 4)
      const cg = ctx.createLinearGradient(-10, -25, 10, 5)
      cg.addColorStop(0, '#222'); cg.addColorStop(0.5, '#fff'); cg.addColorStop(1, '#222')
      ctx.fillStyle = cg
      ctx.beginPath(); ctx.roundRect(-10, -22, 20, 26, 4); ctx.fill()
      ctx.fillStyle = '#000'
      ctx.beginPath(); ctx.arc(0, -10, 4, 0, Math.PI * 2); ctx.fill()
      ctx.restore()

      // Hook atas
      ctx.save()
      ctx.translate(ax, ay)
      const hg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 12)
      hg.addColorStop(0, '#fff'); hg.addColorStop(1, '#333')
      ctx.fillStyle = hg
      ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill()
      ctx.restore()

      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [isMobile])

  const onWrapMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return
    const wrap = wrapRef.current; const card = cardRef.current
    if (!wrap || !card) return
    const wrapRect = wrap.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const mouseY   = e.clientY - wrapRect.top
    const ay = 14
    const cy = cardRect.top - wrapRect.top
    const midY = (ay + cy) / 2
    const dx = (e.clientX - wrapRect.left) - (wrapRect.width / 2)
    const dy = mouseY - midY
    if (Math.sqrt(dx*dx + dy*dy) < 60) {
      phy.current.lanyardDragging  = true
      phy.current.lanyardMouseY    = mouseY
    }
  }

  const onWrapMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return
    const wrap = wrapRef.current; if (!wrap) return
    const wrapRect = wrap.getBoundingClientRect()
    phy.current.lanyardMouseY = e.clientY - wrapRect.top
    const card = cardRef.current
    if (!card || !phy.current.mouseInCard) return
    const cardRect = card.getBoundingClientRect()
    phy.current.mx = ((e.clientX - cardRect.left) / cardRect.width  - 0.5) * 2
    phy.current.my = ((e.clientY - cardRect.top)  / cardRect.height - 0.5) * 2
  }

  const onWrapMouseUp = () => {
    phy.current.lanyardDragging = false
  }

  return (
    <div
      ref={wrapRef}
      className="relative flex justify-center"
      style={{ height: isMobile ? 'auto' : '620px', userSelect: 'none' }}
      onMouseDown={onWrapMouseDown}
      onMouseMove={onWrapMouseMove}
      onMouseUp={onWrapMouseUp}
      onMouseLeave={onWrapMouseUp}
    >
      {/* Canvas lanyard — hanya desktop */}
      {!isMobile && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 1 }}
        />
      )}

      {/* Card */}
      <div
        ref={cardRef}
        onMouseEnter={() => { phy.current.mouseInCard = true; setHovered(true) }}
        onMouseLeave={() => { phy.current.mouseInCard = false; setHovered(false) }}
        className="absolute"
        style={{
          top: isMobile ? 0 : isVisible ? '120px' : '-600px',
          position: isMobile ? 'relative' : 'absolute',
          width: '300px',
          zIndex: 2,
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
          cursor: isMobile ? 'default' : 'grab',
          opacity: isVisible ? 1 : 0,
          transition: isMobile
            ? 'opacity 0.6s ease'
            : 'top 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.6s ease',
          filter: hovered && !isMobile
            ? 'drop-shadow(0 40px 55px rgba(0,0,0,0.9)) drop-shadow(0 0 25px rgba(139,26,26,0.35))'
            : 'drop-shadow(0 25px 40px rgba(0,0,0,0.7))',
        }}
      >
        <div
          className="rounded-[2.5rem] p-3 relative"
          style={{
            background: 'linear-gradient(145deg, #1a1a1a, #0a0a0a)',
            border: '2px solid #2a2a2a',
            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.08), 0 10px 20px rgba(0,0,0,0.5)',
          }}
        >
          <div className="rounded-[1.8rem] overflow-hidden" style={{ background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div
              className="relative w-full overflow-hidden"
              style={{
                height: '340px',
                filter: hovered && !isMobile ? 'grayscale(0%)' : 'grayscale(100%)',
                transition: 'filter 0.6s ease',
              }}
            >
              <Image
                src="/images/about.jpg"
                fill alt="Reza"
                className="object-cover object-top"
                sizes="300px"
                style={{
                  transform: hovered ? 'scale(1.08)' : 'scale(1.0)',
                  transition: 'transform 0.6s ease',
                  transformOrigin: 'center top',
                }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,1) 100%)' }} />
              <div className="absolute bottom-0 left-0 right-0 px-6 pb-7 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" style={{ boxShadow: '0 0 8px #8b1a1a' }} />
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px', letterSpacing: '0.2em', fontWeight: 700 }}>VERIFIED</span>
                </div>
                <p className="text-white font-black" style={{ fontSize: '22px', letterSpacing: '0.02em', lineHeight: 1.1 }}>
                  REZA REFKA KURNIAWAN
                </p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', letterSpacing: '0.12em', marginTop: '5px' }}>
                  Creative Intelligence
                </p>
              </div>
            </div>

            <div
              className="px-6 py-4 flex items-center justify-center"
              style={{ background: 'linear-gradient(90deg, rgba(139,26,26,0.12), transparent)', borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex gap-2 flex-wrap justify-center">
                {['Data Science', 'Visual Strategy', 'Multimedia Arts'].map((s) => (
                  <span key={s} style={{
                    fontSize: '9px', padding: '3px 10px', borderRadius: '8px',
                    background: 'rgba(139,26,26,0.2)',
                    border: '1px solid rgba(139,26,26,0.35)',
                    color: 'rgba(255,200,200,0.85)', fontWeight: 600,
                  }}>{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Gloss */}
          <div className="absolute inset-0 pointer-events-none rounded-[2.5rem]" style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)',
          }} />
        </div>
      </div>
    </div>
  )
}
