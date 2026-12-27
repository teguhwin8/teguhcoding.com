import { MessageCircle } from "lucide-react";
import { Slash } from "@/components/slash";
import { whatsappConsultUrl } from "@/lib/chatbot/constants";
import type { Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    title: "Siap membuat website?",
    text: "Konsultasi awal gratis. Biasanya dibalas di hari yang sama.",
    button: "WhatsApp Teguh",
  },
  en: {
    title: "Ready to build your website?",
    text: "The first consultation is free. I usually reply the same day.",
    button: "WhatsApp Teguh",
  },
};

/** Closing call to action. The only large blue block on a page. */
export function CtaBand({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <section className="on-dark relative overflow-hidden rounded-lg bg-brand p-8 text-on-brand md:p-12">
      <svg
        viewBox="0 0 1152 190"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 hidden h-full w-full lg:block"
        aria-hidden="true"
      >
        <Slash x={600} width={150} height={190} className="fill-brand-hover" />
      </svg>
      <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="t-h2">{text.title}</h2>
          <p className="mt-2 text-on-brand-muted">{text.text}</p>
        </div>
        <a
          href={whatsappConsultUrl(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-inverse w-full shrink-0 sm:w-auto"
        >
          <MessageCircle size={18} aria-hidden="true" />
          {text.button}
        </a>
      </div>
    </section>
  );
}
