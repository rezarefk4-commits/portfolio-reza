'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'

export default function IDCard3D() {
  const canvasRef   = useRef<HTMLCanvasElement>(null)
  const cardRef     = useRef<HTMLDivElement>(null)
  const wrapRef     = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false) // State untuk memicu animasi masuk

  // ── Semua state fisika dalam satu ref ─────────────────────────
  const phy = useRef({
    rotX: -4, rotY: 0,
    velX: 0,  velY: 0,
    angle: 0, angleVel: 0,
    mouseInCard: false,
    mx: 0, my: 0,
    cardDragging: false,
    cardDragVX: 0, cardPrevX: 0,
    pullY: 0, pullVY: 0,
    lanyardDragging: false,
    lanyardMouseY: 0,
    cardDropY: 0,
  })

  // ── Pemicu Animasi "Mental" saat Section Masuk Layar ──────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true); // Mulai animasi jatuh saat masuk layar
        }
      },
      { threshold: 0.15 } // Picu saat 15% section terlihat
    );

    if (wrapRef.current) observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, []);

  // ── Canvas: gambar lanyard ────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    const wrap   = wrapRef.current
    if (!canvas || !wrap) return

    const resize = () => {
      canvas.width  = wrap.clientWidth
      canvas.height = wrap.clientHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let animId: number
    let textOffset = 0

    const draw = () => {
      const ctx = canvas.getContext('2d')
      if (!ctx) { animId = requestAnimationFrame(draw); return }

      const p      = phy.current
      const W      = canvas.width
      const H      = canvas.height
      ctx.clearRect(0, 0, W, H)

      const cardEl = cardRef.current
      if (!cardEl) { animId = requestAnimationFrame(draw); return }

      const wrapRect = wrap.getBoundingClientRect()
      const cardRect = cardEl.getBoundingClientRect()

      const cx = cardRect.left - wrapRect.left + cardRect.width / 2
      const cy = cardRect.top  - wrapRect.top

      const ax = W / 2
      const ay = 14

      const midX = (ax + cx) / 2
      const midY = (ay + cy) / 2 + p.pullY

      const drawLanyard = (offsetX: number, color: string, width: number, alpha: number, isLeather = false) => {
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.moveTo(ax + offsetX, ay)
        ctx.quadraticCurveTo(
          ax + offsetX + (midX - ax) * 0.5, midY - 20,
          midX + offsetX, midY
        )
        ctx.quadraticCurveTo(
          midX + offsetX + (cx - midX) * 0.5, midY + 20,
          cx + offsetX, cy
        )
        ctx.strokeStyle = color
        ctx.lineWidth   = width
        ctx.lineCap     = 'round'
        ctx.lineJoin    = 'round'
        
        if (isLeather) {
          ctx.setLineDash([2, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.stroke()
        }
        ctx.globalAlpha = 1
      }

      drawLanyard(4, 'rgba(0,0,0,0.6)', 22, 0.4)
      drawLanyard(0, '#5a0c0c', 20, 1) 
      drawLanyard(0, '#8b1a1a', 16, 1) 
      drawLanyard(-6, 'rgba(255,255,255,0.15)', 1.5, 0.8, true)
      drawLanyard(6, 'rgba(255,255,255,0.15)', 1.5, 0.8, true)
      drawLanyard(0, 'rgba(255,255,255,0.05)', 8, 1)

      const REPEAT = 'PORTOFOLIO - REZA  ·  '
      ctx.font         = 'bold 8px monospace'
      ctx.textBaseline = 'middle'

      type Pt = { x: number; y: number; angle: number; dist: number }
      const pts: Pt[] = []
      let totalLen = 0
      let prevX = ax, prevY = ay
      const STEPS = 120

      for (let i = 1; i <= STEPS; i++) {
        const t = i / STEPS
        let x: number, y: number
        if (t <= 0.5) {
          const t2  = t * 2
          const mt  = 1 - t2
          const cpx = ax + (midX - ax) * 0.5
          const cpy = midY - 20
          x = mt*mt*ax + 2*mt*t2*cpx + t2*t2*midX
          y = mt*mt*ay + 2*mt*t2*cpy + t2*t2*midY
        } else {
          const t2  = (t - 0.5) * 2
          const mt  = 1 - t2
          const cpx = midX + (cx - midX) * 0.5
          const cpy = midY + 20
          x = mt*mt*midX + 2*mt*t2*cpx + t2*t2*cx
          y = mt*mt*midY + 2*mt*t2*cpy + t2*t2*cy
        }
        const dx = x - prevX
        const dy = y - prevY
        totalLen += Math.sqrt(dx*dx + dy*dy)
        pts.push({ x, y, angle: Math.atan2(dy, dx), dist: totalLen })
        prevX = x; prevY = y
      }

      const charW = ctx.measureText('A').width + 1
      textOffset = (textOffset + 0.35) % (REPEAT.length * charW)
      const fullText = REPEAT.repeat(10)
      let pIdx = 0
      let d    = textOffset

      for (let ci = 0; ci < fullText.length; ci++) {
        if (d >= totalLen) break
        while (pIdx < pts.length - 1 && pts[pIdx].dist < d) pIdx++
        const pt = pts[pIdx]
        ctx.save()
        ctx.translate(pt.x, pt.y)
        ctx.rotate(pt.angle)
        ctx.fillStyle = 'rgba(255,200,150,0.45)'
        ctx.fillText(fullText[ci], 0, 0)
        ctx.restore()
        d += charW
      }

      if (p.lanyardDragging || p.pullY > 2) {
        ctx.beginPath()
        ctx.arc(midX, midY, 8, 0, Math.PI * 2)
        ctx.fillStyle = p.lanyardDragging ? 'rgba(255,50,50,0.5)' : 'rgba(255,255,255,0.1)'
        ctx.fill()
      }

      ctx.save()
      ctx.translate(cx, cy - 4)
      const cg = ctx.createLinearGradient(-10, -25, 10, 5)
      cg.addColorStop(0, '#222')
      cg.addColorStop(0.3, '#888')
      cg.addColorStop(0.5, '#fff')
      cg.addColorStop(0.7, '#888')
      cg.addColorStop(1, '#222')
      ctx.fillStyle = cg
      ctx.beginPath()
      ctx.roundRect(-10, -22, 20, 26, 4)
      ctx.fill()
      ctx.fillStyle = '#000'
      ctx.beginPath()
      ctx.arc(0, -10, 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      ctx.save()
      ctx.translate(ax, ay)
      const hg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 12)
      hg.addColorStop(0, '#fff')
      hg.addColorStop(1, '#333')
      ctx.fillStyle = hg
      ctx.beginPath()
      ctx.arc(0, 0, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // ── Physics loop ─────────────────────────────────────────────
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    let raf: number

    const tick = () => {
      const p = phy.current

      if (p.lanyardDragging) {
        const wrapEl = wrapRef.current
        if (wrapEl) {
          const wrapRect = wrapEl.getBoundingClientRect()
          const cardRect = card.getBoundingClientRect()
          const naturalMid = (14 + (cardRect.top - wrapRect.top)) / 2
          const target = Math.max(0, p.lanyardMouseY - naturalMid)
          p.pullY  = target * 0.85
          p.pullVY = 0
        }
      } else {
        const spring  = -p.pullY * 0.18 
        const damping = -p.pullVY * 0.28 
        p.pullVY += spring + damping
        p.pullY  += p.pullVY
        p.cardDropY = p.pullY * 0.35
      }

      const time = Date.now() * 0.002
      const idleX = Math.sin(time) * 1.5
      const idleY = Math.cos(time * 0.8) * 1.2

      if (p.mouseInCard && !p.cardDragging) {
        p.velX += ((-p.my * 15) - p.rotX) * 0.09
        p.velY += (( p.mx * 15) - p.rotY) * 0.09
        p.velX *= 0.72; p.velY *= 0.72
        p.rotX += p.velX; p.rotY += p.velY
      } else if (p.cardDragging) {
        const dv = (p.cardPrevX - p.mx) * 0.0015
        p.angleVel  += dv
        p.cardPrevX  = p.mx
      } else {
        p.velX += ((-4 + idleY) - p.rotX) * 0.045
        p.velY += ((idleX) - p.rotY) * 0.045
        p.velX *= 0.80; p.velY *= 0.80
        p.rotX += p.velX; p.rotY += p.velY
        
        p.angleVel += -p.angle * 0.055 + (Math.sin(time * 0.5) * 0.001)
        p.angleVel *= 0.90
        p.angle    += p.angleVel
      }

      const swingDeg = p.angle * (180 / Math.PI)
      const dropPx   = p.cardDropY

      card.style.transform = `
        translateY(${dropPx}px)
        rotate(${swingDeg}deg)
        perspective(1000px)
        rotateX(${p.rotX}deg)
        rotateY(${p.rotY}deg)
      `
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onWrapMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrap   = wrapRef.current
    const card   = cardRef.current
    if (!wrap || !card) return
    const wrapRect = wrap.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const mouseX = e.clientX - wrapRect.left
    const mouseY = e.clientY - wrapRect.top
    const ax     = wrapRect.width / 2
    const ay     = 14
    const cy     = cardRect.top - wrapRect.top
    const midY   = (ay + cy) / 2
    const dx = mouseX - (ax + (cardRect.left - wrapRect.left + cardRect.width / 2)) / 2
    const dy = mouseY - midY
    const dist = Math.sqrt(dx*dx + dy*dy)
    if (dist < 60) {
      phy.current.lanyardDragging = true
      phy.current.lanyardMouseY   = mouseY
    }
  }

  const onWrapMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current
    if (!wrap) return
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
    phy.current.cardDragging    = false
  }

  const onCardEnter = () => { phy.current.mouseInCard = true;  setHovered(true)  }
  const onCardLeave = () => {
    phy.current.mouseInCard  = false
    phy.current.cardDragging = false
    setHovered(false)
  }

  return (
    <div
      ref={wrapRef}
      className="relative flex justify-center"
      style={{ height: '700px', userSelect: 'none', cursor: 'default' }}
      onMouseDown={onWrapMouseDown}
      onMouseMove={onWrapMouseMove}
      onMouseUp={onWrapMouseUp}
      onMouseLeave={onWrapMouseUp}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      <div
        ref={cardRef}
        onMouseEnter={onCardEnter}
        onMouseLeave={onCardLeave}
        className={`absolute transition-all`}
        style={{
          top: isVisible ? '140px' : '-600px', // Posisi awal jauh di atas
          width: '320px', 
          zIndex: 2,
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
          cursor: 'grab',
          opacity: isVisible ? 1 : 0,
          transitionDuration: isVisible ? '1200ms' : '0ms',
          transitionTimingFunction: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Rumus "Mental" (Bounce)
          filter: hovered
            ? 'drop-shadow(0 50px 65px rgba(0,0,0,0.9)) drop-shadow(0 0 30px rgba(139,26,26,0.4))'
            : 'drop-shadow(0 30px 45px rgba(0,0,0,0.8))',
        }}
      >
        <div
          className="rounded-[2.5rem] p-3 relative"
          style={{
            background: 'linear-gradient(145deg, #1a1a1a, #0a0a0a)',
            border: '2px solid #2a2a2a',
            boxShadow: `
              inset 0 2px 4px rgba(255,255,255,0.1), 
              inset 0 -2px 4px rgba(0,0,0,0.8),
              0 10px 20px rgba(0,0,0,0.5)
            `,
          }}
        >
          <div
            className="rounded-[1.8rem] overflow-hidden relative"
            style={{
              background: '#0a0a0a',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div
              className="relative w-full overflow-hidden"
              style={{
                height: '380px',
                filter: hovered ? 'grayscale(0%)' : 'grayscale(100%)',
                transition: 'filter 0.6s ease',
              }}
            >
              <Image
                src="/images/about.jpg"
                fill
                alt="Reza"
                className="object-cover object-top"
                priority
                style={{
                  transform: hovered ? 'scale(1.12)' : 'scale(1.0)',
                  transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                  transformOrigin: 'center top',
                }}
              />

              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,1) 100%)',
                }}
              />

              <div className="absolute bottom-0 left-0 right-0 px-7 pb-8 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div
                    className="w-2 h-2 rounded-full bg-red-600 animate-pulse"
                    style={{ boxShadow: '0 0 10px #8b1a1a' }}
                  />
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px', letterSpacing: '0.2em', fontWeight: 700 }}>
                    VERIFIED 
                  </span>
                </div>
                <p
                  className="text-white font-black"
                  style={{
                    fontSize: '26px',
                    letterSpacing: '0.02em',
                    lineHeight: 1.1,
                    textShadow: '0 4px 15px rgba(0,0,0,0.8)',
                  }}
                >
                  REZA REFKA KURNIAWAN
                </p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', letterSpacing: '0.12em', marginTop: '6px', fontWeight: 500 }}>
                  Creative Intelligence
                </p>
              </div>
            </div>

            <div
              className="px-7 py-5 flex items-center justify-center"
              style={{
                background: 'linear-gradient(90deg, rgba(139,26,26,0.15), transparent)',
                borderTop: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div className="flex gap-2 flex-wrap justify-center">
                {['Data Science', 'Visual Strategy', 'Multimedia Arts'].map((s) => (
                  <span
                    key={s}
                    style={{
                      fontSize: '10px', padding: '4px 12px', borderRadius: '8px',
                      background: 'rgba(139,26,26,0.25)',
                      border: '1px solid rgba(139,26,26,0.4)',
                      color: 'rgba(255,200,200,0.9)',
                      fontWeight: 600
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div
            className="absolute inset-0 pointer-events-none rounded-[2.5rem]"
            style={{
              background: hovered
                ? 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 40%, rgba(255,255,255,0.05) 100%)'
                : 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)',
              transition: 'background 0.4s ease',
            }}
          />
        </div>
      </div>
    </div>
  )
}