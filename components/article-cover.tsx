import Image from "next/image";
import { Slash } from "@/components/slash";

type Variant = "navy" | "brand" | "tint";

const VARIANTS: Record<Variant, { box: string; wide: string; thin: string; logo: string }> = {
  navy: { box: "bg-navy text-on-brand", wide: "fill-brand", thin: "fill-on-brand", logo: "/logo-putih.png" },
  brand: { box: "bg-brand text-on-brand", wide: "fill-brand-hover", thin: "fill-on-brand", logo: "/logo-putih.png" },
  tint: { box: "bg-brand-tint text-navy", wide: "fill-brand", thin: "fill-navy", logo: "/logo.png" },
};

const SECURITY = /security|keamanan|server|nginx|linux|vps|cve/i;
const COMPARISON = /\bvs\b|review|ulasan|perbandingan|bandingkan|comparison/i;

/** Navy: keamanan dan server. Biru: ulasan dan perbandingan. Biru muda: kabar dan tutorial. */
function pickVariant(title: string, tags: string[]): Variant {
  if (tags.some((tag) => SECURITY.test(tag))) return "navy";
  if (COMPARISON.test(title) || tags.some((tag) => COMPARISON.test(tag))) return "brand";
  return "tint";
}

/** "NGINX2Root di Nginx: Server Bisa Diambil Alih" menjadi "NGINX2Root di Nginx". */
function shortTitle(title: string): string {
  const [first] = title.split(/:\s|\s[—–]\s/);
  return first.trim().includes(" ") ? first.trim() : title;
}

/** Cover otomatis untuk artikel tanpa gambar cover. Mengisi lebar induknya dengan rasio 16:9. */
export function ArticleCover({ title, tags = [] }: { title: string; tags?: string[] }) {
  const variant = VARIANTS[pickVariant(title, tags)];
  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden [container-type:inline-size] ${variant.box}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1200 675" className="absolute inset-0 h-full w-full">
        <Slash x={800} width={170} height={675} className={variant.wide} />
        <Slash x={1030} width={40} height={675} className={variant.thin} />
      </svg>
      <div className="absolute inset-0 flex flex-col justify-between p-[7cqw]">
        <p className="line-clamp-3 max-w-[62cqw] text-balance text-[7cqw] font-bold leading-[1.18] tracking-tight">
          {shortTitle(title)}
        </p>
        <Image src={variant.logo} alt="" width={96} height={96} className="h-[9cqw] w-[9cqw]" />
      </div>
    </div>
  );
}
