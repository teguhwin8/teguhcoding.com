import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  title: string;
  id?: string;
  link?: { href: string; label: string };
}

export function SectionHeading({ title, id, link }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 id={id} className="t-h2">
        {title}
      </h2>
      {link && (
        <Link href={link.href} className="link-action">
          {link.label}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
