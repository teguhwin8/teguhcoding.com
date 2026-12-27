import type { Metadata } from "next";
import ContactChat from "@/components/contact-chat";
import type { Locale, Localized } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const TEXT: Localized<{ title: string; description: string; ogDescription: string }> = {
  id: {
    title: "Kontak",
    description:
      "Ceritakan kebutuhan website atau aplikasi Anda. Asisten Teguh membantu merangkum detail sebelum diteruskan ke Teguh Widodo.",
    ogDescription:
      "Ceritakan kebutuhan website atau aplikasi Anda kepada Asisten Teguh atau hubungi Teguh langsung lewat WhatsApp dan email.",
  },
  en: {
    title: "Contact",
    description:
      "Tell us about the website or app you need. Teguh's Assistant helps summarize the details before passing them on to Teguh Widodo.",
    ogDescription:
      "Tell Teguh's Assistant about the website or app you need, or contact Teguh directly on WhatsApp and email.",
  },
};

export function contactMetadata(locale: Locale): Metadata {
  const { title, description, ogDescription } = TEXT[locale];
  return pageMetadata({
    locale,
    title,
    description,
    path: "/contact",
    ogTitle: `${title} — Teguh Widodo`,
    ogDescription,
  });
}

export function ContactPage({ locale }: { locale: Locale }) {
  return <ContactChat locale={locale} />;
}
