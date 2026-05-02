import { useEffect, useRef } from 'react'

export function useScrollReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Sembunyikan elemen dulu sebelum terlihat
    el.style.opacity = '0'
    el.style.transform = 'translateY(32px)'
    el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Elemen mulai terlihat → tampilkan
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          observer.disconnect() // Animasi hanya sekali, tidak berulang
        }
      },
      { threshold: 0.15 }
      // 0.15 = animasi mulai saat 15% elemen masuk layar
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return ref
  // ref ini yang nantinya dipasang ke elemen HTML via ref={...}
}