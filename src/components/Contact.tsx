'use client'
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ nama: '', email: '', pesan: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', form)
    setSent(true)
  }

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200`

  const inputStyle = {
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.10)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  }

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">

        {/* Card pembungkus utama */}
        <div
          className="rounded-2xl p-6 md:p-8"
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.07)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Left: Info */}
            <div
              className="rounded-2xl p-6 space-y-4"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
            >
              <div>
                <h2 className="text-xl font-bold text-white">Contact</h2>
                <p className="text-gray-400 text-sm mt-1">
                  Ready to help with  Analyst Data, design, video, and editing projects.
                </p>
              </div>

              {[
                { label: 'Status', value: 'Available for Freelance', dot: 'bg-green-500' },
                { label: 'Email', value: 'rezarefk4@gmail.com', dot: 'bg-gray-600' },
                { label: 'Instagram', value: 'instagram.com/rezarefka', dot: 'bg-gray-600' },
                { label: 'My Brand', value: 'instagram.com/belumada', dot: 'bg-gray-600' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 px-4 py-3 rounded-2xl transition-all duration-200"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.09)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                >
                  <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.dot}`} />
                  <div>
                    <p className="text-gray-500 text-xs">{item.label}</p>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Form */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white">Send a Message</h3>
                <p className="text-gray-500 text-sm">Available for freelance / commission & collaboration</p>
              </div>

              {sent ? (
                <div
                  className="p-6 text-center rounded-2xl"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.10)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                  }}
                >
                  <p className="text-green-400 font-semibold">✅ Pesan terkirim!</p>
                  <p className="text-gray-500 text-sm mt-1">Terima kasih, Reza akan segera menghubungi kamu.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="text-gray-400 text-xs mb-1.5 block">Nama</label>
                    <input
                      type="text"
                      placeholder="Tulis Namata Disini"
                      required
                      value={form.nama}
                      onChange={(e) => setForm({ ...form, nama: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                      onFocus={(e) => {
                        e.currentTarget.style.border = '1px solid rgba(192, 57, 43, 0.6)'
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.10)'
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                      }}
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1.5 block">Email</label>
                    <input
                      type="email"
                      placeholder="Kalo Disini Emailta nah..."
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                      onFocus={(e) => {
                        e.currentTarget.style.border = '1px solid rgba(192, 57, 43, 0.6)'
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.10)'
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                      }}
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-1.5 block">Pesan</label>
                    <textarea
                      rows={5}
                      placeholder="Tulis Pesanta Disini......."
                      required
                      value={form.pesan}
                      onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                      className={`${inputClass} resize-none`}
                      style={inputStyle}
                      onFocus={(e) => {
                        e.currentTarget.style.border = '1px solid rgba(192, 57, 43, 0.6)'
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.10)'
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 text-white"
                    style={{
                      background: 'rgba(192, 57, 43, 0.25)',
                      border: '1px solid rgba(192, 57, 43, 0.40)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(192, 57, 43, 0.40)'
                      e.currentTarget.style.borderColor = 'rgba(192, 57, 43, 0.70)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(192, 57, 43, 0.25)'
                      e.currentTarget.style.borderColor = 'rgba(192, 57, 43, 0.40)'
                    }}
                  >
                    Kirim Pesan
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
