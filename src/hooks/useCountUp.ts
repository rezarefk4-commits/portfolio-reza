import { useEffect, useRef, useState } from 'react'

// Sesuaikan angka ini dengan durasi intro screen kamu (ms)
// Intro kamu = 3 detik total (2s tampil + 1s fade out)
const INTRO_DURATION = 3000

export function useCountUp(target: number, duration = 1800, startOnView = true) {
  const [count, setCount] = useState(0)
  const ref               = useRef<HTMLDivElement>(null)
  const started           = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const run = () => {
      if (started.current) return
      started.current = true

      const startTime = performance.now()

      const tick = (now: number) => {
        const elapsed  = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased    = 1 - Math.pow(1 - progress, 3)
        setCount(Math.floor(eased * target))
        if (progress < 1) requestAnimationFrame(tick)
        else setCount(target)
      }

      requestAnimationFrame(tick)
    }

    // Tunggu intro selesai dulu baru mulai
    const introDelay = setTimeout(() => {
      if (!startOnView) {
        run()
        return
      }

      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) run() },
        { threshold: 0.4 }
      )
      observer.observe(el)

      // Note: cleanup observer di dalam setTimeout tidak bisa
      // langsung return, jadi kita simpan referensinya
      ;(el as any).__observer = observer
    }, INTRO_DURATION)

    return () => {
      clearTimeout(introDelay)
      // Cleanup observer kalau ada
      const obs = (el as any).__observer
      if (obs) obs.disconnect()
    }
  }, [target, duration, startOnView])

  return { count, ref }
}
