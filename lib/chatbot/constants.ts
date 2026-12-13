// Konstanta yang aman dipakai di komponen client (tanpa isi prompt bot).
export const BOT_NAME = "Asisten Teguh";
export const WHATSAPP_URL = "https://wa.me/6285868474405";
export const CONTACT_EMAIL = "teguhwin8@gmail.com";

// Tautan WhatsApp untuk tombol konsultasi di halaman publik, dengan pesan pembuka.
export const WHATSAPP_CONSULT_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Halo Mas Teguh, saya mau tanya soal pembuatan website untuk usaha saya."
)}`;
