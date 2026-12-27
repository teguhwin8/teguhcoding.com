import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

interface FaqSectionProps {
  items: { question: string; answer: string }[];
  title: string;
}

export function FaqSection({ items, title }: FaqSectionProps) {
  return (
    <section aria-labelledby="faq-heading">
      <SectionHeading id="faq-heading" title={title} />
      <div className="max-w-text border-t border-line">
        {items.map((item) => (
          <details key={item.question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="t-h3">{item.question}</h3>
              <Plus
                size={20}
                aria-hidden="true"
                className="shrink-0 text-brand transition-transform group-open:rotate-45"
              />
            </summary>
            <p className="pb-6 text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
