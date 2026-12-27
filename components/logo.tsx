import Link from "next/link";
import Image from "next/image";
import { localePath, type Locale } from "@/lib/i18n";

interface LogoProps {
  locale: Locale;
  onClick?: () => void;
}

export function Logo({ locale, onClick }: LogoProps) {
  return (
    <Link
      href={localePath(locale, "/")}
      onClick={onClick}
      aria-label={locale === "id" ? "teguhcoding, ke beranda" : "teguhcoding, go to home page"}
      className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm text-lg font-bold tracking-tight text-ink"
    >
      <Image src="/logo.png" alt="" width={32} height={32} className="h-8 w-8" priority />
      teguhcoding
    </Link>
  );
}
