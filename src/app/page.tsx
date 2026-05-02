'use client'

import Navbar        from '@/components/Navbar'
import Hero          from '@/components/Hero'
import Services      from '@/components/Services'
import Featured      from '@/components/Featured'
import About         from '@/components/About'
import Portfolio     from '@/components/Portfolio'
import Tools         from '@/components/Tools'
import Contact       from '@/components/Contact'
import Footer        from '@/components/Footer'
import CursorGlow    from '@/components/CursorGlow'
import IntroScreen   from '@/components/IntroScreen'
import Certification from '@/components/Certification'

export default function Home() {
  return (
    <main className="relative">
      <IntroScreen />
      <CursorGlow />
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="work">
        <Featured />
      </section>

      <section id="certification">
        <Certification />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="portfolio">
        <Portfolio />
      </section>

      <section id="tools">
        <Tools />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </main>
  )
}
