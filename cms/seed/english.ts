// English versions of the first projects and services. Once filled in, edit them in the dashboard
// (language menu: Inggris), not here.

export const projectsEn: Record<
  string,
  { title: string; description: string; longDescription: string; features: string[] }
> = {
  "openwa-contribution": {
    title: "OpenWA — Open Source Contribution",
    description:
      "Saved contact name fix for the WhatsApp chat list, merged and shipped in OpenWA v0.43.1",
    longDescription:
      "OpenWA is the open source WhatsApp gateway I run on my own production server. I noticed the chat list showed WhatsApp profile names instead of the names saved in the address book. After tracing the cause in the code, I opened an issue, wrote the fix with regression tests, and sent a pull request. The maintainer reviewed it, strengthened the fix, and merged it the same day, and the change shipped in OpenWA v0.43.1.\n\nThe same day, my issue about SQLite disk space not being returned after message retention pruning was also accepted and implemented by the maintainer as automatic compaction. Both issues were closed after the release, and the new version now runs on my own server.\n\nWhat I did:\n  - Diagnosed the bug from real session data and code reading\n  - Filed a public issue with no personal data\n  - Wrote the fix with regression tests\n  - Pull request merged and shipped in v0.43.1\n  - Retention issue that led to the compaction feature",
    features: [
      "Bug diagnosed from production use",
      "Public issue and pull request",
      "Regression tests",
      "Merged and shipped in v0.43.1",
      "Running on my own server",
    ],
  },
  sementigaroda: {
    title: "Sementigaroda Web",
    description: "A modern company website built with Next.js and Tailwind CSS",
    longDescription:
      "The Sementigaroda company website reflects the company's professionalism and drive to innovate. It has interactive sections, Framer Motion animations, and a responsive Tailwind CSS design. With a focus on speed and SEO, it helps the company present its products and services effectively while keeping visitors engaged.\n\nKey features:\n  - Dynamic animations and transitions\n  - Interactive product gallery\n  - SEO-optimized pages\n  - Responsive, mobile-friendly design\n  - Fast load times\n  - Secure contact form",
    features: [
      "Dynamic animations and transitions",
      "Interactive product gallery",
      "SEO-optimized content",
      "Responsive design",
      "Fast loading performance",
      "Secure contact form",
    ],
  },
  "quran-online": {
    title: "Quran Online Indonesia",
    description:
      "A modern Quran web app with Indonesian translation, recitation audio, and AI-powered Q&A",
    longDescription:
      "Quran Online Indonesia is a modern web app for reading the Quran with an Indonesian translation. It is built with Next.js and uses a minimalist design that is comfortable to read. It includes recitation audio, an AI Q&A for questions about the Quran, bookmarks, verse search by keyword, and PDF downloads for offline reading.\n\nKey features:\n  - Recitation audio for every verse and surah\n  - AI Q&A powered by OpenAI\n  - Verse search by keyword\n  - Bookmarks for favorite verses\n  - Surah downloads as PDF\n  - Per-verse and per-surah views\n  - Dark mode and light mode\n  - Responsive design for all devices",
    features: [
      "Recitation audio player",
      "AI-powered Q&A",
      "Verse search by keyword",
      "Verse bookmarks",
      "PDF downloads for offline reading",
      "Dark mode & light mode",
      "Responsive design",
      "Progressive Web App (PWA)",
    ],
  },
  travl: {
    title: "Travl",
    description: "A full stack travel booking platform built with Next.js and NestJS",
    longDescription:
      "Travl is a complete travel booking platform built as the final project of the Full Stack Software Engineering program at RevoU. It demonstrates full stack skills such as secure authentication, complex database relations, and a responsive frontend.",
    features: [
      "User authentication & authorization",
      "Flight and hotel booking system",
      "Payment gateway integration",
      "Admin dashboard",
      "Responsive design for all devices",
      "Backend & frontend unit testing",
    ],
  },
};

/** English text for "Layanan & Harga", looked up by the Indonesian text. */
export const servicesEn: Record<string, string> = {
  "Pembuatan website": "Websites",
  "Landing page (1 halaman untuk promosi produk/acara)":
    "Landing page (1 page to promote a product or event)",
  "Rp1,5 – 3 juta": "Rp1.5 – 3 million",
  "Company profile (5–8 halaman, isi bisa diubah sendiri)":
    "Company profile (5–8 pages, content you can edit yourself)",
  "Rp3,5 – 7 juta": "Rp3.5 – 7 million",
  "Website sekolah/madrasah (profil, berita, galeri, data guru, agenda, info PPDB)":
    "School website (profile, news, gallery, teachers, calendar, admissions info)",
  "Rp4 – 8 juta": "Rp4 – 8 million",
  "Tambahan modul PPDB online (formulir pendaftaran + rekap untuk admin)":
    "Online admissions add-on (registration form + summary for admins)",
  "+Rp3 – 6 juta": "+Rp3 – 6 million",
  "Toko online (katalog, keranjang, ongkir, pembayaran online)":
    "Online store (catalog, cart, shipping costs, online payment)",
  "Rp7 – 15 juta": "Rp7 – 15 million",
  Aplikasi: "Apps",
  "Aplikasi web custom (sistem informasi, dashboard, absensi, dll.)":
    "Custom web app (information systems, dashboards, attendance, etc.)",
  "mulai Rp15 juta, tergantung fitur": "from Rp15 million, depending on features",
  "Aplikasi mobile Android/iOS": "Android/iOS mobile app",
  "mulai Rp25 juta, tergantung fitur": "from Rp25 million, depending on features",
  "Keamanan website & anti-judol": "Website security & gambling spam removal",
  "Audit: cek apakah website disusupi judi online, lengkap dengan bukti dan cara memperbaikinya":
    "Audit: check whether your website has been injected with online gambling content, with evidence and how to fix it",
  GRATIS: "FREE",
  "Pembersihan sekali bayar: hapus sisipan judol dan backdoor, tutup celah, garansi bersih 30 hari":
    "One-time cleanup: remove injected content and backdoors, close the holes, 30-day clean guarantee",
  "Rp750 ribu – 1,5 juta": "Rp750 thousand – 1.5 million",
  "Proteksi bulanan: pemantauan mingguan, update rutin, backup, pembersihan ulang gratis":
    "Monthly protection: weekly monitoring, regular updates, backups, free repeat cleanup",
  "Rp250 ribu/bulan atau Rp2,5 juta/tahun": "Rp250 thousand/month or Rp2.5 million/year",
  "Pindah & amankan: pembersihan + migrasi ke hosting/VPS aman + 1 bulan proteksi":
    "Move & secure: cleanup + migration to secure hosting/VPS + 1 month of protection",
  "Rp2 – 4 juta": "Rp2 – 4 million",
  Perawatan: "Maintenance",
  "Perawatan website (update, backup, pemantauan, perubahan kecil)":
    "Website maintenance (updates, backups, monitoring, small changes)",
  "Rp300 – 750 ribu/bulan": "Rp300 – 750 thousand/month",

  "Konsultasi awal gratis.": "The first consultation is free.",
  "Harga di atas adalah kisaran. Harga final ditentukan Teguh setelah kebutuhan jelas.":
    "The prices above are ranges. Teguh sets the final price once your needs are clear.",
  "Sudah termasuk: tampilan responsif (HP & desktop), SSL, SEO dasar, panduan singkat cara mengelola isi, dan garansi perbaikan bug 30 hari setelah serah terima.":
    "Included: responsive design (phone & desktop), SSL, basic SEO, a short guide to managing your content, and a 30-day bug fix warranty after handover.",
  "Belum termasuk biaya hosting dan domain (dihitung terpisah sesuai kebutuhan).":
    "Hosting and domain costs are not included (calculated separately based on your needs).",
  "Pembayaran: DP 50% di awal, pelunasan saat serah terima. Proyek besar bisa dicicil per tahap.":
    "Payment: 50% down payment, the balance at handover. Large projects can be paid in stages.",
  "Untuk sekolah, instansi, dan yayasan tersedia invoice/kuitansi resmi. Ada potongan harga kalau beberapa website dikerjakan sekaligus.":
    "Official invoices and receipts are available for schools, institutions, and foundations. There is a discount when several websites are built at once.",

  "Berapa biaya pembuatan website?": "How much does a website cost?",
  "Kisarannya: landing page Rp1,5–3 juta, company profile Rp3,5–7 juta, website sekolah Rp4–8 juta, dan toko online Rp7–15 juta. Angka pastinya tergantung jumlah halaman dan fitur, dan baru ditentukan setelah kebutuhan jelas. Konsultasi awalnya gratis.":
    "The ranges are: landing page Rp1.5–3 million, company profile Rp3.5–7 million, school website Rp4–8 million, and online store Rp7–15 million. The exact figure depends on the number of pages and features, and is set once your needs are clear. The first consultation is free.",
  "Apa saja yang sudah termasuk dalam paket pembuatan website?":
    "What is included in a website package?",
  "Tampilan responsif untuk HP dan desktop, SSL, SEO dasar, panduan singkat cara mengelola isi, dan garansi perbaikan bug 30 hari setelah serah terima.":
    "A responsive design for phones and desktops, SSL, basic SEO, a short guide to managing your content, and a 30-day bug fix warranty after handover.",
  "Siapa PT Kreasi Web Nusantara?": "Who is PT Kreasi Web Nusantara?",
  "Badan usaha yang saya (Teguh Widodo) pimpin untuk menagih proyek secara resmi. Jadi ada invoice dan kuitansi atas nama perusahaan, tapi yang Anda ajak bicara dan yang mengerjakan tetap saya sendiri.":
    "The company that I (Teguh Widodo) run to bill projects officially. You get invoices and receipts in the company's name, but the person you talk to and the person doing the work is still me.",
  "Apakah harga sudah termasuk hosting dan domain?":
    "Do the prices include hosting and a domain?",
  "Belum. Biaya hosting dan domain dihitung terpisah sesuai kebutuhan website Anda.":
    "No. Hosting and domain costs are calculated separately based on what your website needs.",
  "Bagaimana sistem pembayarannya?": "How does payment work?",
  "DP 50% di awal dan pelunasan saat serah terima. Untuk proyek besar, pembayaran bisa dicicil per tahap.":
    "A 50% down payment, with the balance due at handover. Large projects can be paid in stages.",
  "Apakah melayani sekolah, instansi, atau yayasan?":
    "Do you work with schools, institutions, or foundations?",
  "Ya. Tersedia website sekolah/madrasah lengkap dengan modul PPDB online, serta invoice dan kuitansi resmi untuk sekolah, instansi, dan yayasan. Ada potongan harga jika beberapa website dikerjakan sekaligus.":
    "Yes. School websites can include an online admissions module, and official invoices and receipts are available for schools, institutions, and foundations. There is a discount when several websites are built at once.",
  "Website saya disusupi judi online, apakah bisa dibersihkan?":
    "My website was injected with online gambling content. Can it be cleaned?",
  "Bisa. Audit awal untuk mengecek apakah website disusupi judi online gratis, lengkap dengan bukti dan cara memperbaikinya. Setelah itu tersedia layanan pembersihan, proteksi bulanan, atau pemindahan ke hosting yang lebih aman.":
    "Yes. The initial audit to check whether your website has been injected is free, with evidence and how to fix it. After that you can choose a cleanup, monthly protection, or a move to more secure hosting.",
  "Teknologi apa yang digunakan?": "What technologies do you use?",
  "Next.js, React, Laravel, NestJS, dan Vue.js, disesuaikan dengan kebutuhan proyek. Server dan keamanan website juga ditangani langsung.":
    "Next.js, React, Laravel, NestJS, and Vue.js, depending on what the project needs. I also handle servers and website security directly.",
  "Berapa lama respons setelah menghubungi?": "How quickly will I get a reply?",
  "Biasanya dibalas di hari yang sama, paling lambat 1x24 jam di hari kerja.":
    "Usually the same day, and within 24 hours on business days at the latest.",

  "Daftar harga jasa pembuatan website dari Yogyakarta: landing page mulai Rp1,5 juta, company profile, website sekolah, toko online, dan keamanan website. Konsultasi gratis.":
    "Website development pricing from Yogyakarta, Indonesia: landing pages from Rp1.5 million, company profiles, school websites, online stores, and website security. Free consultation.",
};
