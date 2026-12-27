# Design Teguh Coding

Aturan tampilan teguhcoding.com. Versi lengkap dengan contoh tiap komponen: https://claude.ai/artifact/Tjj63PhshKY7vKBdEDVG43 (privat).

Nilai warna, bayangan, dan ukuran ada di `app/(frontend)/globals.css`, dan tersedia sebagai class Tailwind lewat `tailwind.config.ts`. Jangan menulis kode warna langsung di komponen.

## Warna

| Class | Dipakai untuk |
| --- | --- |
| `brand`, `brand-hover`, `brand-tint` | Satu-satunya warna aksen: tombol utama, link, menu aktif, tag aktif |
| `navy` | Teks di atas `brand-tint` dan tombol putih, blok kode, cover artikel |
| `ink`, `ink-muted`, `ink-subtle` | Judul, isi, keterangan kecil |
| `page`, `surface` | Latar halaman, latar bagian yang dibedakan |
| `line`, `control` | Garis kartu dan pemisah, garis tombol dan kolom isian |
| `success`, `danger` (+ `-tint`) | Status dan pesan |

Tanpa gradasi. Satu halaman paling banyak punya satu blok besar berwarna brand, yaitu `CtaBand`.

## Tulisan

Satu font: Plus Jakarta Sans. Pakai class ukuran yang sudah ada:

`t-display` (hanya beranda), `t-h1`, `t-h2`, `t-h3`, `t-lead`, `t-body`, `t-small`, `t-action`, `t-label`, `t-meta`.

- Ukuran terkecil 13px (`t-meta`).
- Judul ditulis seperti kalimat biasa: "Pengalaman kerja", bukan "Pengalaman Kerja".
- Tidak ada label huruf kapital kecil di atas judul.
- Sapaan "Anda", penulis menyebut diri "saya". Satu halaman satu bahasa.

## Jarak dan bentuk

- `page` untuk lebar halaman (1152px), `page-top` untuk halaman tanpa hero, `section` untuk jarak antar bagian, `max-w-text` (720px) untuk teks panjang.
- Sudut: `rounded-sm` 6px untuk tag, `rounded-md` 10px untuk tombol dan kolom isian, `rounded-lg` 16px untuk kartu dan gambar. Tombol dan tag tidak berbentuk pil.
- Bayangan (`shadow-float`) hanya untuk elemen melayang: chat, pencarian, menu HP.
- Semua rata kiri, termasuk Blog dan Pencarian.
- Tanpa animasi saat halaman dibuka dan tanpa teks berjalan. Area sentuh minimal 44px.

## Komponen

| Kebutuhan | Pakai |
| --- | --- |
| Tombol | `btn-primary`, `btn-secondary`, `btn-inverse` (di atas biru), `btn-icon` |
| Link | `link-action` (berdiri sendiri, dengan ikon), `link-inline` (di dalam kalimat) |
| Judul halaman, judul bagian | `PageHeader`, `SectionHeading` |
| Kartu, tag, status, isian | `card` + `card-link`, `tag`, `status`, `form-input` |
| Proyek, artikel, harga | `ProjectCard`, `ArticleCard`, `PriceList` |
| Pengalaman, pendidikan | `HistoryItem`, urut dari yang terbaru |
| Tanya jawab, ajakan penutup | `FaqSection`, `CtaBand` |

Ikon dari Lucide, ukuran 16, 18, atau 20.

## Logo dan cover artikel

- `public/logo.png` di latar terang, `public/logo-putih.png` di latar brand atau navy. Tulisan "teguhcoding" selalu huruf kecil.
- Garis miring dari logo (`Slash`) hanya dipakai di cover artikel dan `CtaBand`.
- Artikel tanpa gambar cover, atau yang gambarnya gagal dimuat, otomatis memakai `ArticleCover`: navy untuk keamanan dan server, biru untuk ulasan dan perbandingan, biru muda untuk lainnya.
