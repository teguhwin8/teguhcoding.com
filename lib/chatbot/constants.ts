import type { Locale, Localized } from "@/lib/i18n";

// Konstanta yang aman dipakai di komponen client (tanpa isi prompt bot).
export const BOT_NAME: Localized<string> = { id: "Asisten Teguh", en: "Teguh's Assistant" };
export const WHATSAPP_URL = "https://wa.me/6285868474405";
export const CONTACT_EMAIL = "teguhwin8@gmail.com";

// Tautan WhatsApp untuk tombol konsultasi di halaman publik, dengan pesan pembuka.
const CONSULT_MESSAGE: Localized<string> = {
  id: "Halo Mas Teguh, saya mau tanya soal pembuatan website untuk usaha saya.",
  en: "Hi Teguh, I have a question about building a website for my business.",
};

export const whatsappConsultUrl = (locale: Locale): string =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(CONSULT_MESSAGE[locale])}`;
