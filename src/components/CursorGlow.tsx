'use client'
// ↑ WAJIB ada karena komponen ini pakai fitur browser (mouse event)
// Next.js by default jalan di server, 'use client' memberitahu Next.js
// bahwa komponen ini harus jalan di browser

import { useEffect, useRef } from 'react'
// useEffect → untuk menjalankan kode setelah komponen muncul di browser
// useRef    → untuk memegang referensi langsung ke elemen HTML (div glow-nya)

export default function CursorGlow() {

  // glowRef adalah "remote control" ke div merah kita
  // Dengan ini kita bisa langsung ubah posisi div tanpa render ulang
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {

    // Fungsi ini dipanggil SETIAP KALI mouse bergerak
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return
      // e.clientX → posisi kursor dari kiri layar (dalam pixel)
      // e.clientY → posisi kursor dari atas layar (dalam pixel)

      glowRef.current.style.left = `${e.clientX}px`
      glowRef.current.style.top  = `${e.clientY}px`
      // Kita set posisi div = posisi kursor
      // transform: translate(-50%, -50%) di bawah yang bikin titik tengahnya pas di kursor
    }

    // Pasang event listener ke seluruh window
    window.addEventListener('mousemove', handleMouseMove)

    // CLEANUP: Kalau komponen dihapus dari halaman,
    // event listener ikut dihapus supaya tidak bocor memori
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }

  }, [])
  // [] artinya useEffect ini hanya jalan SEKALI saat komponen pertama muncul

  return (
    <div
      ref={glowRef}
      // ↑ Menghubungkan glowRef ke div ini
      // Jadi glowRef.current = div ini
      style={{
        position: 'fixed',
        // fixed → posisinya relatif ke layar, tidak ikut scroll

        pointerEvents: 'none',
        // Sangat penting! Tanpa ini div akan MEMBLOK semua klik
        // pointerEvents: none = div ini "tembus", klik lewat ke elemen di bawahnya

        zIndex: 9,
        // Di atas background tapi di bawah konten (navbar, teks, dll)
        // Pastikan semua komponen lain punya z-index lebih tinggi jika perlu

        width: '700px',
        height: '700px',
        // Ukuran lingkaran cahaya
        // Makin besar = cahaya menyebar lebih luas

        borderRadius: '50%',
        // Membuat div jadi lingkaran sempurna

        transform: 'translate(-50%, -50%)',
        // Tanpa ini, pojok kiri atas div yang ngikutin kursor
        // Dengan ini, TITIK TENGAH div yang ngikutin kursor
        // -50% dari width = geser kiri 350px
        // -50% dari height = geser atas 350px

        background: `radial-gradient(
          circle,
          rgba(192, 57, 43, 0.20) 0%,
          rgba(139, 26, 26, 0.08) 40%,
          transparent 70%
        )`,
        // radial-gradient(circle, ...) = gradient berbentuk lingkaran dari tengah ke luar
        //
        // rgba(192, 57, 43, 0.20) → merah terang, opacity 20%, di titik TENGAH
        // rgba(139, 26, 26, 0.08) → merah gelap, opacity 8%, di 40% dari tengah
        // transparent 70%         → mulai transparan total di 70% dari tengah
        //
        // Hasilnya: tengah agak terang → makin ke luar makin memudar → hilang

        transition: 'left 0.10s ease, top 0.10s ease',
        // Ini yang bikin gerakannya SMOOTH, tidak langsung loncat
        // 0.10s = delay 100ms antara posisi kursor dan posisi div
        // Makin kecil (0.02s) = makin responsif tapi kurang smooth
        // Makin besar (0.30s) = lebih smooth tapi terasa lambat/lag

        willChange: 'left, top',
        // Memberitahu browser bahwa left dan top akan sering berubah
        // Browser akan optimasi rendering untuk properti ini
        // Efeknya: animasi lebih smooth, tidak patah-patah
      }}
    />
    // Div ini tidak punya children (isi) karena dia hanya efek visual
  )
}