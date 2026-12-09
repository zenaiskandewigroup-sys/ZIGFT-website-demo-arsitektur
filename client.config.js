// ================================================================
// ZIGFT STUDIO — CLIENT CONFIG
// Semua identitas, konten, gambar, CTA, SEO, dan WhatsApp diatur di sini.
// Edit file ini untuk setiap client. Jangan edit mesin index.html.
// ================================================================
export default {
  brand: {
    name: "INTERLOOK.ID",
    descriptor: "ARCHITECTURE & DESIGN STUDIO",
    location: "Bandung, Indonesia",
    email: "hello@interlook.id",
    phoneDisplay: "+62 857-8314-2567",
    hours: "Monday – Saturday · 09.00–17.00 WIB",
    logo: "gambar/logo.png",
    year: "2026"
  },

  contact: {
    whatsappNumber: "6285783142567", // kode negara, tanpa +, spasi, atau strip
    whatsappGreeting: "Halo INTERLOOK.ID, saya ingin berdiskusi mengenai proyek saya.",
    formIntro: "Halo INTERLOOK.ID, saya ingin konsultasi mengenai proyek saya.",
    instagramUrl: "https://instagram.com/",
    instagramLabel: "@interlook.id",
    mapUrl: ""
  },

  theme: {
    background: "#F4F1EA",
    surface: "#E8E4DA",
    ink: "#222720",
    muted: "#77796F",
    accent: "#A8875F",
    line: "#D6D0C4",
    dark: "#20251F"
  },

  demo: {
    showRibbon: true,
    ribbonText: "DEMO WEBSITE · A CONCEPT BY ZIGFT STUDIO",
    footerCredit: "WEBSITE CONCEPT BY ZIGFT STUDIO"
  },

  // Gambar OG khusus preview WhatsApp. Gunakan gambar publik 1200x630.
  // Untuk preview sosial, isi URL absolut HTTPS, bukan path relatif.
  seo: {
    title: "INTERLOOK.ID — Architecture & Design Studio",
    description: "Studio arsitektur dan desain interior yang merancang ruang dengan identitas, fungsi, dan karakter.",
    canonicalUrl: "https://zigft-website-demo-arsitektur.vercel.app/",
    ogTitle: "INTERLOOK.ID | Architecture & Design Studio",
    ogDescription: "Discover thoughtful architecture and interior spaces by INTERLOOK.ID.",
    ogImage: "https://zigft-website-demo-arsitektur.vercel.app//gambar/og-preview.jpg",
    ogImageAlt: "INTERLOOK.ID — Architecture & Design Studio",
    twitterCard: "summary_large_image",
    themeColor: "#F4F1EA"
  },

  navigation: {
    items: [
      { label: "STUDIO", href: "#about" },
      { label: "PROJECTS", href: "#works" },
      { label: "SERVICES", href: "#services" },
      { label: "PROCESS", href: "#process" },
      { label: "CONTACT", href: "#contact" }
    ],
    cta: "DISCUSS A PROJECT"
  },

  hero: {
    eyebrow: "ARCHITECTURE · INTERIOR · BANDUNG, INDONESIA",
    line1: "Spaces shaped",
    line2: "around life.",
    description: "Kami merancang arsitektur dan interior yang berangkat dari cara manusia hidup, bergerak, dan berinteraksi dengan ruang.",
    primaryCta: "START A PROJECT",
    secondaryCta: "EXPLORE OUR WORK",
    note: "Thoughtful spaces. Timeless character.",
    image: "gambar/hero.png",
    imageAlt: "Featured contemporary architecture project",
    imageLabel: "FEATURED RESIDENCE · BANDUNG",
    index: "01 / 05"
  },

  about: {
    eyebrow: "A STUDIO BUILT AROUND PEOPLE",
    title: "Every space begins with a better question.",
    paragraphs: [
      "Kami percaya desain yang baik tidak dimulai dari bentuk semata, melainkan dari pemahaman terhadap manusia, konteks, dan kebutuhan yang membentuk sebuah ruang.",
      "Melalui pendekatan yang kolaboratif dan terukur, kami menerjemahkan gagasan menjadi lingkungan yang fungsional, berkarakter, dan relevan dalam jangka panjang."
    ],
    signature: "Design with purpose. Create with meaning.",
    image: "gambar/about.png",
    imageAlt: "Architecture studio and design process",
    facts: [
      { value: "01", label: "Understand the brief" },
      { value: "02", label: "Explore possibilities" },
      { value: "03", label: "Shape the details" }
    ]
  },

  portfolio: {
    eyebrow: "A SELECTION OF OUR WORK",
    title: "Selected projects",
    intro: "Setiap proyek memiliki konteks dan cerita yang berbeda. Berikut beberapa contoh karya pilihan.",
    items: [
      { title: "The Connection House", type: "RESIDENTIAL", location: "Bandung, Indonesia", year: "2025", image: "gambar/project-01.png", alt: "Contemporary residential architecture" },
      { title: "Senja Tropical House", type: "RESIDENTIAL", location: "Bali, Indonesia", year: "2025", image: "gambar/project-02.png", alt: "Tropical residence surrounded by greenery" },
      { title: "Atelier 28", type: "COMMERCIAL", location: "Jakarta, Indonesia", year: "2024", image: "gambar/project-03.png", alt: "Modern commercial interior" },
      { title: "The Grove Villa", type: "HOSPITALITY", location: "Lombok, Indonesia", year: "2024", image: "gambar/project-04.png", alt: "Modern villa architecture" }
    ]
  },

  services: {
    eyebrow: "WHAT WE CAN CREATE TOGETHER",
    title: "From the first idea to the finer details.",
    intro: "Layanan desain yang disesuaikan dengan kebutuhan, karakter, dan skala setiap proyek.",
    items: [
      { number: "01", title: "Architectural Design", description: "Pengembangan konsep, studi kebutuhan, tata ruang, fasad, hingga rancangan arsitektur yang menyeluruh." },
      { number: "02", title: "Interior Design", description: "Perancangan ruang dalam melalui komposisi material, pencahayaan, furnitur, warna, dan detail." },
      { number: "03", title: "Residential Design", description: "Desain hunian yang merespons gaya hidup, kebutuhan keluarga, kondisi tapak, dan potensi lingkungan." },
      { number: "04", title: "Commercial & Hospitality", description: "Ruang usaha dan hospitality yang memperkuat identitas brand sekaligus pengalaman pengunjung." }
    ]
  },

  process: {
    eyebrow: "HOW WE WORK",
    title: "A clear process. A considered outcome.",
    intro: "Kolaborasi yang baik membutuhkan alur kerja yang transparan, komunikasi terbuka, dan keputusan desain yang terarah.",
    steps: [
      { number: "01", title: "Discovery", description: "Memahami kebutuhan, ruang lingkup, referensi, lokasi, dan target proyek." },
      { number: "02", title: "Concept", description: "Menyusun arah desain, eksplorasi ide, dan konsep awal yang disepakati bersama." },
      { number: "03", title: "Development", description: "Mengembangkan desain, material, tata ruang, visualisasi, dan detail sesuai lingkup pekerjaan." },
      { number: "04", title: "Delivery", description: "Presentasi hasil akhir dan penyerahan dokumen sesuai kesepakatan proyek." }
    ]
  },

  philosophy: {
    eyebrow: "OUR DESIGN BELIEF",
    quote: "“Good design is not simply what a space looks like. It is how thoughtfully that space works for the people within it.”",
    note: "Form follows purpose. Character follows context."
  },

  inquiry: {
    eyebrow: "TELL US ABOUT YOUR PROJECT",
    title: "Let's make room for a good idea.",
    description: "Ceritakan kebutuhan dan gambaran proyek Anda. Tim kami akan menghubungi Anda melalui WhatsApp untuk diskusi awal.",
    submitText: "SEND PROJECT INQUIRY",
    note: "Form ini membuka WhatsApp dengan pesan yang sudah disiapkan. Data tidak disimpan di website.",
    services: ["Residential Architecture", "Interior Design", "Commercial / Hospitality", "Renovation / Redesign", "Consultation / Not sure yet"],
    budgets: ["Belum ditentukan", "Di bawah Rp100 juta", "Rp100 juta – Rp250 juta", "Rp250 juta – Rp500 juta", "Rp500 juta – Rp1 miliar", "Di atas Rp1 miliar"]
  },

  closing: {
    eyebrow: "THE NEXT STEP STARTS HERE",
    title: "Have a space in mind?",
    description: "Mari mulai percakapan tentang ruang yang ingin Anda wujudkan.",
    cta: "LET'S TALK",
    image: "gambar/contact.png",
    imageAlt: "Architectural detail and material composition"
  },

  form: {
    nameLabel: "Nama lengkap",
    emailLabel: "Email",
    phoneLabel: "Nomor WhatsApp",
    projectLabel: "Nama proyek (opsional)",
    serviceLabel: "Jenis kebutuhan",
    budgetLabel: "Estimasi anggaran",
    messageLabel: "Ceritakan proyek Anda",
    messagePlaceholder: "Lokasi, ukuran, kebutuhan ruang, timeline, atau hal lain yang perlu kami ketahui..."
  },

  footer: {
    tagline: "ARCHITECTURE · INTERIOR · THOUGHTFUL SPACES",
    copyright: "ALL RIGHTS RESERVED."
  }
};
