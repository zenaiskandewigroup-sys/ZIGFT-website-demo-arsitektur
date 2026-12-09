# ZIGFT Studio — Studio Presence

Template website one-page arsitektur/interior dengan tampilan editorial premium dan konfigurasi client terpusat.

## Struktur
- `client.config.js` — satu-satunya tempat mengubah identitas, konten, warna, gambar, kontak, form, SEO, dan preview WhatsApp.
- `index.template.html` — mesin/layout. Jangan edit untuk pekerjaan client biasa.
- `build.mjs` — generator HTML statis. Membaca `client.config.js`, memasukkan metadata OG ke HTML mentah, lalu menghasilkan `dist/`.
- `gambar/` — masukkan seluruh gambar client di sini.

## Cara mengedit client
Edit `client.config.js`. Pastikan:
1. `brand.name`, email, lokasi, nomor WhatsApp benar.
2. Semua gambar sesuai path dan nama file.
3. `seo.canonicalUrl` diisi URL website yang akan dipakai.
4. `seo.ogImage` diisi URL HTTPS absolut menuju gambar preview, misalnya `https://domain-client.com/gambar/og-preview.jpg`.
5. Gambar OG sebaiknya 1200x630 px (rasio 1.91:1), JPG/PNG, dan bisa diakses publik tanpa login.

## Build lokal
Perlu Node.js 18 atau lebih baru. Tidak perlu npm install.

```bash
node build.mjs
```

Hasil siap deploy ada di `dist/`. Deploy isi folder `dist` ke Vercel.

## Vercel
- Framework Preset: Other
- Build Command: `node build.mjs`
- Output Directory: `dist`
- Install Command: kosong / default tanpa dependency
- Root Directory: folder project

Jika deploy dari GitHub, push ke repo lalu atur pengaturan di Vercel seperti di atas.

## Catatan penting WhatsApp
WhatsApp membaca Open Graph dari HTML mentah yang disajikan server. Browser JavaScript tidak cukup untuk mengubah thumbnail crawler. Karena itu, generator build menyuntikkan `og:title`, `og:description`, `og:image`, canonical, dan Twitter metadata dari `client.config.js` ke HTML sebelum deploy.

Setelah mengganti `ogImage` atau metadata, build dan deploy ulang. Preview WhatsApp dapat tersimpan di cache; uji dengan URL baru atau tunggu cache diperbarui.

## Isi folder gambar
Sediakan file:
- `logo.png`
- `hero.png`
- `about.png`
- `project-01.png` sampai `project-04.png`
- `contact.png`
- `og-preview.jpg`

Jangan gunakan placeholder portfolio sebagai proyek nyata tanpa izin/konfirmasi client. Ganti nama, lokasi, tahun, dan foto dengan portofolio asli client.
