'use client'

import dynamic          from 'next/dynamic'
import Navbar           from '@/components/Navbar'
import Hero             from '@/components/Hero'
import Services         from '@/components/Services'
import Featured         from '@/components/Featured'
import Certification    from '@/components/Certification'
import About            from '@/components/About'
import Portfolio        from '@/components/Portfolio'
import Tools            from '@/components/Tools'
import Contact          from '@/components/Contact'
import Footer           from '@/components/Footer'

// Lazy load komponen berat — tidak block initial render
const IntroScreen = dynamic(() => import('@/components/IntroScreen'), { ssr: false })
const CursorGlow  = dynamic(() => import('@/components/CursorGlow'),  { ssr: false })
const IDCard3D    = dynamic(() => import('@/components/IDCard3D'),    { ssr: false })

export default function Home() {
  return (
    <main className="relative">
      <IntroScreen />
      <CursorGlow />
      <Navbar />

      <Hero />
      <Services />
      <Featured />
      <Certification />
      <About />
      <Portfolio />
      <Tools />
      <Contact />
      <Footer />
    </main>
  )
}
