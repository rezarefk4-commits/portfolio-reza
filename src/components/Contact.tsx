'use client'
import { useState } from 'react'

// ⚠️ GANTI dengan endpoint Formspree kamu: https://formspree.io/f/xxxxxxxx
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mgodvqry'

export default function Contact() {
  const [form, setForm] = useState({ nama: '', email: '', pesan: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name:    form.nama,
          email:   form.email,
          message: form.pesan,
          _subject: `[Portfolio] Pesan dari ${form.nama}`,
        }),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ nama: '', email: '', pesan: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.10)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  }
  const inputClass = `w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200`

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.border = '1px solid rgba(192,57,43,0.6)'
    e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
  }
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.border = '1px solid rgba(255,255,255,0.10)'
    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
  }

  return (
    <section id="contact" className="py-12 relative z-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">

        {/* Header */}
        <span className="badge mb-4 inline-block">Contact</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">Let's Work Together</h2>
        <p className="text-gray-500 text-sm mb-8">Terbuka untuk freelance, kolaborasi, dan proyek kreatif.</p>

        <div
          className="rounded-2xl p-5 md:p-8"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

            {/* Left: Info */}
            <div
              className="rounded-2xl p-5 space-y-4"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div>
                <h3 className="text-lg font-bold text-white">Hire Me</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Siap membantu proyek desain, video, foto, dan data analytics kamu.
                </p>
              </div>

              {[
                { label: 'Status',    value: 'Available for Freelance', dot: 'bg-green-500' },
                { label: 'Email',     value: 'rezarefk4@gmail.com',      dot: 'bg-blue-500/70' },
                { label: 'Instagram', value: '@rezarefka',                dot: 'bg-pink-500/70' },
                { label: 'My Brand',  value: '@shootanddance',            dot: 'bg-purple-500/70' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 px-4 py-3 rounded-xl transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.dot}`} />
                  <div>
                    <p className="text-gray-500 text-xs">{item.label}</p>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}

              {/* Quick action: langsung email */}
              <a
                href="mailto:rezarefk4@gmail.com?subject=Hire%20Me%20-%20Portfolio&body=Halo%20Reza%2C%20saya%20tertarik%20untuk%20bekerja%20sama..."
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 text-white"
                style={{
                  background: 'rgba(192,57,43,0.15)',
                  border: '1px solid rgba(192,57,43,0.35)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(192,57,43,0.28)'
                  e.currentTarget.style.borderColor = 'rgba(192,57,43,0.6)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(192,57,43,0.15)'
                  e.currentTarget.style.borderColor = 'rgba(192,57,43,0.35)'
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Kirim Email Langsung
              </a>
            </div>

            {/* Right: Form */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white">Send a Message</h3>
                <p className="text-gray-500 text-sm">Pesan kamu akan langsung masuk ke Gmail saya.</p>
              </div>

              {status === 'sent' ? (
                <div
                  className="p-6 text-center rounded-2xl"
                  style={{
                    background: 'rgba(34,197,94,0.08)',
                    border: '1px solid rgba(34,197,94,0.25)',
                  }}
                >
                  <p className="text-2xl mb-2">✅</p>
                  <p className="text-green-400 font-semibold">Pesan terkirim!</p>
                  <p className="text-gray-500 text-sm mt-1">Reza akan segera membalas pesan kamu.</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-xs text-gray-500 underline"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="text-gray-400 text-xs mb-1.5 block">Nama</label>
                    <input
                      type="text"
                      placeholder="Nama kamu"
                      required
                      value={form.nama}
                      onChange={(e) => setForm({ ...form, nama: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                      onFocus={onFocus}
                      onBlur={onBlur}
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1.5 block">Email</label>
                    <input
                      type="email"
                      placeholder="Email kamu"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                      onFocus={onFocus}
                      onBlur={onBlur}
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1.5 block">Pesan</label>
                    <textarea
                      rows={4}
                      placeholder="Ceritakan proyek atau kebutuhan kamu..."
                      required
                      value={form.pesan}
                      onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                      className={`${inputClass} resize-none`}
                      style={inputStyle}
                      onFocus={onFocus as any}
                      onBlur={onBlur as any}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-400 text-xs">Gagal kirim. Coba lagi atau email langsung.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 text-white disabled:opacity-60"
                    style={{
                      background: status === 'sending'
                        ? 'rgba(192,57,43,0.2)'
                        : 'rgba(192,57,43,0.25)',
                      border: '1px solid rgba(192,57,43,0.40)',
                    }}
                    onMouseEnter={(e) => {
                      if (status !== 'sending') {
                        e.currentTarget.style.background = 'rgba(192,57,43,0.40)'
                        e.currentTarget.style.borderColor = 'rgba(192,57,43,0.70)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(192,57,43,0.25)'
                      e.currentTarget.style.borderColor = 'rgba(192,57,43,0.40)'
                    }}
                  >
                    {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan ✦'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
