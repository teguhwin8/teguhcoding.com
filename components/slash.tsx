// Kemiringan garis miring di logo: 160 ke samping untuk setiap 370 ke bawah.
const SLOPE = 160 / 370;

interface SlashProps {
  /** Posisi kiri bawah garis. */
  x: number;
  width: number;
  /** Tinggi viewBox tempat garis ini digambar. */
  height: number;
  className: string;
}

/** Garis miring dari logo. Hanya untuk cover artikel dan blok ajakan. */
export function Slash({ x, width, height, className }: SlashProps) {
  const shift = height * SLOPE;
  return (
    <polygon
      className={className}
      points={`${x + shift},0 ${x + shift + width},0 ${x + width},${height} ${x},${height}`}
    />
  );
}
