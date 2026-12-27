import Link from "next/link";
import { LuGithub, LuLinkedin, LuTwitter } from "react-icons/lu";
import { Logo } from "./logo";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/chatbot/constants";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    about:
      "Senior Software Engineer berbasis di Yogyakarta, Indonesia. Membangun web yang cepat, bersih, dan scalable.",
    pages: "Halaman",
    contact: "Kontak",
    links: [
      { href: "/", label: "Beranda" },
      { href: "/jasa-pembuatan-website", label: "Layanan" },
      { href: "/experience", label: "Pengalaman" },
      { href: "/projects", label: "Proyek" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Kontak" },
    ],
  },
  en: {
    about:
      "Senior Software Engineer based in Yogyakarta, Indonesia. Building fast, clean, and scalable websites.",
    pages: "Pages",
    contact: "Contact",
    links: [
      { href: "/", label: "Home" },
      { href: "/jasa-pembuatan-website", label: "Services" },
      { href: "/experience", label: "Experience" },
      { href: "/projects", label: "Projects" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
};

const SOCIALS = [
  { href: "https://github.com/teguhwin8", icon: LuGithub, label: "GitHub" },
  { href: "https://twitter.com/teguhcoding", icon: LuTwitter, label: "Twitter" },
  { href: "https://linkedin.com/in/teguhwin8/", icon: LuLinkedin, label: "LinkedIn" },
];

export function Footer({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <footer className="bg-surface">
      <div className="page pb-6 pt-12">
        <div className="mb-8 grid gap-10 md:grid-cols-[1fr_auto] md:gap-24">
          <div className="max-w-sm">
            <Logo locale={locale} />
            <p className="t-small mt-2 text-ink-muted">{text.about}</p>
            <div className="-ml-3 mt-2 flex">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="btn-icon hover:text-brand"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            {/* Market Backlink publisher badge (sitewide footer) */}
            <div className="mt-4 w-full max-w-[180px]">
              <a href="https://marketbacklink.com/">
                {/* eslint-disable-next-line @next/next/no-img-element -- external verification badge; keep the original src untouched */}
                <img decoding="async" title="Market Backlink" src="https://marketbacklink.com/images/Badge_Verified_MarketBacklink-768.webp" alt="Market Backlink" width="100%" height="auto" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 md:gap-24">
            <nav aria-label={text.pages}>
              <p className="t-label">{text.pages}</p>
              <ul className="t-small mt-3 space-y-2 text-ink-muted">
                {text.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={localePath(locale, href)} className="transition-colors hover:text-brand">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="t-label">{text.contact}</p>
              <ul className="t-small mt-3 space-y-2 text-ink-muted">
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="break-all transition-colors hover:text-brand">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>Yogyakarta, Indonesia</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="t-meta border-t border-line pt-6 text-ink-subtle">
          © {new Date().getFullYear()} teguhcoding.com
        </p>
      </div>
    </footer>
  );
}
