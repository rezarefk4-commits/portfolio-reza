import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Reza Refka Kurniawan – Visual Analyst',
  description: 'Seni menyusun informasi yang kompleks agar mudah dicerna tanpa kehilangan detail.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
