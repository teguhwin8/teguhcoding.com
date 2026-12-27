import type { Locale, Localized } from "@/lib/i18n";

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

const experiences: (Omit<Experience, "period" | "description"> & {
  period: Localized<string>;
  description: Localized<string>;
})[] = [
  {
    id: 1,
    title: "PHP Developer",
    company: "Capio Teknologi Indonesia",
    period: { id: "Mei 2025 – Juli 2025", en: "May 2025 – July 2025" },
    description: {
      id: "Mengembangkan layanan backend dengan PHP untuk mendukung trading real-time dan manajemen portofolio. Mengintegrasikan API keuangan pihak ketiga dan mengoptimalkan alur data transaksi agar performanya lebih baik. Berkolaborasi dengan tim frontend dan mobile untuk menghasilkan integrasi sistem yang aman, mulus, dan scalable.",
      en: "Built PHP backend services supporting real-time trading and portfolio management. Integrated third-party financial APIs and optimized transaction data flows for better performance. Worked with the frontend and mobile teams to deliver secure, smooth, and scalable system integrations.",
    },
    technologies: ["PHP", "Backend Development", "API Integration"],
  },
  {
    id: 2,
    title: "Fullstack Developer",
    company: "PT Hijau Digital International",
    period: { id: "Maret 2019 – Sekarang", en: "March 2019 – Present" },
    description: {
      id: "Mengembangkan dan memelihara aplikasi web dengan Laravel, Next.js, Vue.js, dan NestJS, mempercepat waktu pengiriman proyek klien hingga 20%. Menulis ulang HTML/CSS agar sesuai standar SEO dan aksesibilitas, meningkatkan trafik organik hingga 600%. Mengintegrasikan mesin numerologi berbasis AI untuk perhitungan kepribadian otomatis.",
      en: "Build and maintain web apps with Laravel, Next.js, Vue.js, and NestJS, speeding up client project delivery by up to 20%. Rewrote HTML/CSS to meet SEO and accessibility standards, raising organic traffic by up to 600%. Integrated an AI-based numerology engine for automated personality calculations.",
    },
    technologies: ["Next.js", "Laravel", "Vue.js", "NestJS", "AI Integration"],
  },
  {
    id: 3,
    title: "Frontend Engineer",
    company: "PT Majoo Teknologi Indonesia",
    period: { id: "Januari 2022 – Juni 2023", en: "January 2022 – June 2023" },
    description: {
      id: "Ikut membangun ulang platform SaaS berumur 4 tahun dari PHP CodeIgniter ke stack modern dengan Next.js, termasuk redesain penuh dan migrasi fitur dalam 6 bulan. Menulis puluhan ribu baris kode produksi dengan fokus pada performa dan skalabilitas, dengan tingkat bug produksi mendekati nol.",
      en: "Helped rebuild a 4-year-old SaaS platform from PHP CodeIgniter to a modern Next.js stack, including a full redesign and feature migration within 6 months. Wrote tens of thousands of lines of production code focused on performance and scalability, with a near-zero production bug rate.",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 4,
    title: "Junior Web Developer",
    company: "Politeknik Dharma Patria",
    period: { id: "Januari 2018 – Februari 2019", en: "January 2018 – February 2019" },
    description: {
      id: "Bersama tim membangun dan memelihara website responsif dengan HTML, CSS, JavaScript, dan PHP. Menyusun materi pembelajaran pemrograman web untuk mahasiswa.",
      en: "Built and maintained responsive websites with HTML, CSS, JavaScript, and PHP as part of a team. Prepared web programming course material for students.",
    },
    technologies: ["PHP", "JavaScript", "HTML", "CSS"],
  },
];

export const getExperiences = (locale: Locale): Experience[] =>
  experiences.map((item) => ({
    ...item,
    period: item.period[locale],
    description: item.description[locale],
  }));
