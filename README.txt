ZIGFT WEBSITE DEMO — ARCHITECTURE / INTERIOR STUDIO

STRUKTUR
- index.html
- gambar/
  - README.txt
  - hero.png (tambahkan sendiri)
  - about.png (tambahkan sendiri)
  - contact.png (tambahkan sendiri)
  - project-01.png s/d project-04.png (tambahkan sendiri)
  - logo.png (opsional)

CARA EDIT CLIENT
1. Buka index.html di VS Code, Notepad++, atau editor teks.
2. Cari bagian: const CLIENT = {
3. Ubah data pada object CLIENT saja. Semua teks, brand, warna, gambar,
   layanan, portfolio, kontak, dan isi form dikelola dari sana.
4. Untuk nomor WhatsApp, isi CLIENT.contact.whatsappNumber dengan nomor
   internasional tanpa tanda + atau spasi. Contoh: 6281234567890.
5. Ubah pesan otomatis pada CLIENT.contact.whatsappGreeting dan
   CLIENT.contact.formIntro.
6. Ganti gambar di folder gambar/ atau ubah path pada CLIENT.images.
7. Simpan lalu refresh browser.

FITUR
- One-page responsive landing page.
- Pita DEMO BUATAN ZIGFT STUDIO.
- Hero, about, portfolio, services, philosophy, inquiry form, contact.
- Form konsultasi membuat pesan otomatis dan membuka WhatsApp.
- Pilihan paket dan estimasi budget berasal dari konfigurasi.
- Nama brand yang sama otomatis dipakai di header, SEO title (set manual),
  dan footer; ubah nama pada CLIENT.brand.name dan CLIENT.seo.title.

DEPLOY
Upload folder project ini ke repository GitHub. Pastikan index.html berada
di root repository agar Vercel dapat menyajikannya sebagai static website.
Tidak membutuhkan npm install, framework, backend, atau build command.
