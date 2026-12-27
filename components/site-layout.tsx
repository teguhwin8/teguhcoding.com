import "@/app/(frontend)/globals.css";
import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import ChatWidget from "@/components/chat-widget";
import { LocaleSwitcherProvider } from "@/components/locale-switcher";
import { OG_LOCALE, localePath, type Locale, type Localized } from "@/lib/i18n";
import { Agentation } from "agentation";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const TITLE = "Teguh Widodo — Senior Software Engineer & Web Developer";
const TEXT: Localized<{ description: string; short: string; photoAlt: string; skip: string }> = {
  id: {
    description:
      "Portfolio Teguh Widodo — Senior Software Engineer dengan 6+ tahun pengalaman membangun aplikasi web scalable menggunakan Next.js, React, NestJS, dan TypeScript.",
    short:
      "Portfolio Teguh Widodo — Senior Software Engineer dengan 6+ tahun pengalaman membangun aplikasi web scalable.",
    photoAlt: "Foto profil Teguh Widodo - Software Engineer",
    skip: "Lewati ke konten",
  },
  en: {
    description:
      "Portfolio of Teguh Widodo — Senior Software Engineer with 6+ years of experience building scalable web apps with Next.js, React, NestJS, and TypeScript.",
    short:
      "Portfolio of Teguh Widodo — Senior Software Engineer with 6+ years of experience building scalable web apps.",
    photoAlt: "Profile photo of Teguh Widodo - Software Engineer",
    skip: "Skip to content",
  },
};

export const siteMetadata = (locale: Locale): Metadata => ({
  metadataBase: new URL("https://teguhcoding.com"),
  title: {
    default: TITLE,
    template: "%s | Teguh Widodo",
  },
  description: TEXT[locale].description,
  keywords: [
    "Teguh Widodo",
    "Software Engineer",
    "Frontend Developer",
    "Web Developer",
    "Next.js",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Teguh Widodo" }],
  creator: "Teguh Widodo",
  openGraph: {
    type: "website",
    locale: OG_LOCALE[locale],
    url: localePath(locale, "/"),
    siteName: "Teguh Widodo",
    title: TITLE,
    description: TEXT[locale].short,
    images: [
      {
        url: "/teguh.jpg",
        width: 800,
        height: 800,
        alt: TEXT[locale].photoAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: TEXT[locale].short,
    creator: "@teguhcoding",
    images: ["/teguh.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/favicon.ico" },
    ],
    apple: [
      { url: "/favicon/apple-icon-57x57.png", sizes: "57x57", type: "image/png" },
      { url: "/favicon/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
});

/** The whole document around a public page. Each language has its own root layout using this. */
export function SiteLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className={inter.className} suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:border focus:border-black focus:rounded-lg"
        >
          {TEXT[locale].skip}
        </a>
        <LocaleSwitcherProvider>
          <Navigation locale={locale} />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
        </LocaleSwitcherProvider>
        <Footer locale={locale} />
        <ChatWidget locale={locale} />
        {process.env.NODE_ENV === "development" && <Agentation />}
        <Analytics />
      </body>
    </html>
  );
}
