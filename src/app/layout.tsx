import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Reza Refka Kurniawan – Creative Intelligence',
  description: 'Visual Analyst & Creative Intelligence. Spesialis Graphic Design, Photography, Videography, dan Data Science. Based in Makassar, Indonesia.',
  keywords: ['portfolio', 'graphic design', 'videography', 'data science', 'visual analyst', 'Makassar', 'Reza Refka'],
  authors: [{ name: 'Reza Refka Kurniawan' }],
  openGraph: {
    title: 'Reza Refka Kurniawan – Creative Intelligence',
    description: 'Visual Analyst & Creative Intelligence. Spesialis Graphic Design, Photography, Videography, dan Data Science.',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reza Refka Kurniawan – Creative Intelligence',
    description: 'Visual Analyst & Creative Intelligence.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://lh3.googleusercontent.com" />
        <link rel="dns-prefetch" href="https://lh3.googleusercontent.com" />
        <link rel="dns-prefetch" href="https://drive.google.com" />
      </head>
      <body>{children}</body>
    </html>
  )
}
