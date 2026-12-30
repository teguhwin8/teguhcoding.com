export const projects = [
  {
    id: 7,
    title: "OpenWA — Kontribusi Open Source",
    description:
      "Fix nama kontak tersimpan di daftar chat WhatsApp, merged dan rilis di OpenWA v0.43.1",
    longDescription:
      "OpenWA adalah gateway WhatsApp open source yang saya pakai sendiri di server produksi. Saya menemukan daftar chat menampilkan nama profil WhatsApp, bukan nama yang tersimpan di buku alamat. Setelah menelusuri penyebabnya di kode, saya membuka issue, menulis fix beserta regression test-nya, dan mengirim pull request. Maintainer meninjau, memperkuat fix-nya, lalu merge di hari yang sama, dan perubahan itu rilis di OpenWA v0.43.1.\n\nDi hari yang sama, issue saya soal ruang database SQLite yang tidak kembali ke disk setelah retensi pesan juga diterima dan diimplementasikan maintainer sebagai compaction otomatis. Kedua issue ditutup setelah rilis, dan versi barunya sekarang berjalan di server saya sendiri.\n\nYang dikerjakan:\n  - Diagnosis bug dari data sesi nyata dan penelusuran kode\n  - Issue publik tanpa data pribadi\n  - Fix dengan regression test\n  - Pull request merged dan rilis di v0.43.1\n  - Issue retensi SQLite yang berujung fitur compaction",
    features: [
      "Diagnosis bug dari pemakaian produksi",
      "Issue dan pull request publik",
      "Regression test",
      "Merged dan rilis di v0.43.1",
      "Berjalan di server sendiri",
    ],
    image: "/openwa-contribution.png",
    link: "/projects/openwa-contribution",
    slug: "openwa-contribution",
    technologies: ["TypeScript", "NestJS", "Baileys", "SQLite"],
    demo: "https://github.com/rmyndharis/OpenWA/pull/2499",
  },
  {
    id: 5,
    title: "Sementigaroda Web",
    description:
      "Website perusahaan modern yang dibangun dengan Next.js dan Tailwind CSS",
    longDescription:
      "Website perusahaan Sementigaroda dibuat untuk mencerminkan profesionalisme dan semangat inovasi perusahaan. Website ini memiliki bagian interaktif, animasi dengan Framer Motion, dan desain responsif dengan Tailwind CSS. Dengan fokus pada kecepatan dan SEO, website ini membantu perusahaan menampilkan produk dan layanannya secara efektif sekaligus meningkatkan keterlibatan pengunjung.\n\nFitur utama:\n  - Animasi dan transisi dinamis\n  - Galeri produk interaktif\n  - Halaman yang dioptimalkan untuk SEO\n  - Desain responsif dan ramah perangkat mobile\n  - Waktu muat yang cepat\n  - Formulir kontak yang aman",
    features: [
      "Animasi dan transisi dinamis",
      "Galeri produk interaktif",
      "Konten yang dioptimalkan untuk SEO",
      "Desain responsif",
      "Performa muat yang cepat",
      "Formulir kontak yang aman",
    ],
    image: "/sementigaroda.com.jpg",
    link: "/projects/sementigaroda",
    slug: "sementigaroda",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demo: "https://sementigaroda.com",
  },
  {
    id: 6,
    title: "Quran Online Indonesia",
    description:
      "Aplikasi web Al-Quran modern dengan terjemahan Bahasa Indonesia, audio murottal, dan tanya jawab berbasis AI",
    longDescription:
      "Quran Online Indonesia adalah aplikasi web modern untuk membaca Al-Quran dengan terjemahan Bahasa Indonesia. Dibangun dengan Next.js dan menerapkan desain minimalis yang nyaman untuk membaca. Dilengkapi dengan fitur audio murottal, AI Tanya Jawab untuk menjawab pertanyaan seputar Al-Quran, sistem bookmark, pencarian ayat berdasarkan kata kunci, dan download PDF untuk membaca offline.\n\nFitur utama:\n  - Audio murottal untuk setiap ayat dan surah\n  - AI Tanya Jawab dengan integrasi OpenAI\n  - Pencarian ayat berdasarkan kata kunci\n  - Bookmark ayat favorit\n  - Download surah dalam format PDF\n  - Mode tampilan Per Ayat dan Per Surat\n  - Dark Mode dan Light Mode\n  - Responsive design untuk semua perangkat",
    features: [
      "Pemutar audio murottal",
      "Tanya jawab berbasis AI",
      "Pencarian ayat berdasarkan kata kunci",
      "Bookmark ayat",
      "Download PDF untuk dibaca offline",
      "Dark mode & light mode",
      "Desain responsif",
      "Progressive Web App (PWA)",
    ],
    image: "/quran.jpg",
    link: "/projects/quran-online",
    slug: "quran-online",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API", "PWA"],
    demo: "https://quranonline.teguhcoding.com",
  },
  {
    id: 1,
    title: "Travl",
    description: "Platform pemesanan perjalanan full stack yang dibangun dengan Next.js dan NestJS",
    longDescription:
      "Travl adalah platform pemesanan perjalanan lengkap yang dibangun sebagai proyek akhir program Full Stack Software Engineering di RevoU. Proyek ini menunjukkan kemampuan full stack seperti autentikasi yang aman, relasi database yang kompleks, dan frontend yang responsif.",
    features: [
      "Autentikasi & otorisasi pengguna",
      "Sistem pemesanan tiket pesawat dan hotel",
      "Integrasi payment gateway",
      "Dashboard admin untuk pengelolaan",
      "Desain responsif untuk semua perangkat",
      "Unit testing untuk backend & frontend",
    ],
    image: "/travl.jpg",
    link: "/projects/travl",
    slug: "travl",
    technologies: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Tailwind CSS",
      "Jest",
    ],
    demo: "https://travl.co.id",
  },
];
