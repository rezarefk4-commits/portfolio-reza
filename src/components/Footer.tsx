export default function Footer() {
  return (
    <footer className="relative z-10 py-8 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <p className="text-gray-600 text-sm">© 2026 Reza Refka Kurniawan. All Rights Reserved.</p>
        
        <div className="flex gap-2">
          {[
            { label: 'Top', href: '#home' },
            { label: 'Work', href: '#work' },
            { label: 'Services', href: '#services' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs px-3 py-1.5 rounded-full border transition-colors hover:border-gray-500 text-gray-400 hover:text-white"
              style={{ borderColor: 'var(--border)' }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}