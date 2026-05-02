# Fiqriansyah Surya – Portfolio Website

Website portfolio personal dengan stack:
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- Deploy ke **Vercel**

---

## 📁 Struktur Folder

```
fiqri-portfolio/
├── public/
│   └── images/           ← Taruh foto kamu di sini
│       ├── profile.jpg   ← Foto profil (hero card)
│       └── about.jpg     ← Foto about me (tangan kiri)
│
├── src/
│   ├── app/
│   │   ├── globals.css   ← CSS global + CSS variables warna
│   │   ├── layout.tsx    ← Root layout (metadata SEO)
│   │   └── page.tsx      ← Halaman utama (menyusun semua section)
│   │
│   └── components/
│       ├── Navbar.tsx    ← Navigasi atas (sticky + blur)
│       ├── Hero.tsx      ← Section utama + profile card + stats
│       ├── Services.tsx  ← 3 card layanan
│       ├── Featured.tsx  ← Highlight projects (scroll horizontal)
│       ├── About.tsx     ← About me + foto merah
│       ├── Portfolio.tsx ← Galeri semua karya + filter + search
│       ├── Tools.tsx     ← Daftar software + rating bintang
│       ├── Contact.tsx   ← Info kontak + form kirim pesan
│       └── Footer.tsx    ← Footer + link navigasi
│
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── package.json
```

---

## 🚀 Cara Menjalankan Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Buka browser
# http://localhost:3000
```

---

## 📸 Cara Tambah Foto

1. Buat folder `public/images/`
2. Taruh foto kamu:
   - `profile.jpg` → foto wajah di hero card
   - `about.jpg` → foto di section About Me

3. Di `Hero.tsx`, ganti bagian placeholder dengan:
```tsx
import Image from 'next/image'

// Ganti div placeholder dengan:
<Image src="/images/profile.jpg" width={80} height={80} alt="Fiqri" className="w-full h-full object-cover" />
```

4. Di `About.tsx`, ganti div placeholder dengan:
```tsx
<Image src="/images/about.jpg" fill alt="Fiqri" className="object-cover mix-blend-luminosity opacity-70" />
```

---

## 🎨 Cara Custom Warna

Edit `src/app/globals.css` bagian `:root`:
```css
:root {
  --bg: #0d0d0d;          /* Background utama */
  --bg-card: #1a1a1a;     /* Background card */
  --red: #c0392b;          /* Warna aksen merah */
  --red-glow: #8b1a1a;     /* Warna glow merah di background */
  --text-muted: #a0a0a0;   /* Teks abu-abu */
  --border: #2a2a2a;       /* Warna border card */
}
```

---

## 📝 Cara Tambah Karya Baru

Buka `src/components/Portfolio.tsx`, tambahkan objek baru di array `works`:
```tsx
{
  cat: 'Short Video (IG)',      // Harus sesuai dengan salah satu kategori
  title: 'Judul Karya Baru',
  desc: 'Deskripsi singkat karya ini.',
  tags: ['Short Video (IG)', 'Reels'],
},
```

---

## 📬 Cara Setup Form Kontak

Form default hanya `console.log`. Untuk kirim email sungguhan, gunakan **Formspree** (gratis):

1. Daftar di https://formspree.io
2. Buat form baru, dapatkan endpoint: `https://formspree.io/f/xxxxx`
3. Di `Contact.tsx`, ubah `handleSubmit`:
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  await fetch('https://formspree.io/f/xxxxx', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  setSent(true)
}
```

---

## ☁️ Deploy ke Vercel

```bash
# 1. Push ke GitHub
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/username/fiqri-portfolio.git
git push -u origin main

# 2. Pergi ke https://vercel.com
# 3. Import repository dari GitHub
# 4. Klik Deploy → selesai!
```

Website kamu akan live di: `https://fiqri-portfolio.vercel.app`

---

## ✅ Checklist Sebelum Launch

- [ ] Ganti foto profil di `public/images/`
- [ ] Update data karya di `Portfolio.tsx`
- [ ] Setup form kontak (Formspree)
- [ ] Update metadata di `layout.tsx` (judul, deskripsi)
- [ ] Test di mobile browser
- [ ] Push ke GitHub → Deploy Vercel
