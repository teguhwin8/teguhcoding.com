"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [formStartedAt] = useState<number>(Date.now());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, formStartedAt }),
      });

      if (!response.ok) {
        const data = await response
          .json()
          .catch(() => ({ error: "Terjadi kesalahan saat mengirim pesan." }));
        throw new Error(data.error || "Terjadi kesalahan saat mengirim pesan.");
      }

      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
      setFeedback({
        type: "success",
        message: "Pesan terkirim. Saya balas lewat email secepatnya.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Gagal mengirim pesan. Silakan coba lagi.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="t-label mb-2 text-ink-subtle">
            Kontak
          </p>
          <h1 className="t-h1 mb-4">
            Hubungi saya
          </h1>
          <p className="text-ink-muted max-w-lg">
            Butuh website, aplikasi, atau bantuan soal server dan keamanan
            website? Isi form ini atau langsung chat WhatsApp, nanti saya balas.
          </p>
        </div>

        <div className="grid md:grid-cols-[2fr_3fr] gap-12">
          {/* Info */}
          <div>
            <h2 className="t-h3 mb-6">
              Kontak langsung
            </h2>
            <address className="not-italic space-y-4">
              {[
                { icon: Mail, text: "teguhwin8@gmail.com", href: "mailto:teguhwin8@gmail.com" },
                { icon: Phone, text: "+62 858-6847-4405 (WhatsApp)", href: "https://wa.me/6285868474405" },
                { icon: MapPin, text: "Yogyakarta, Indonesia" },
              ].map(({ icon: Icon, text, href }) => {
                const content = (
                  <>
                    <div className="w-8 h-8 flex items-center justify-center rounded-md bg-surface border border-line">
                      <Icon size={14} className="text-ink" />
                    </div>
                    {text}
                  </>
                );
                const className =
                  "flex items-center gap-3 text-sm text-ink-muted";
                return href ? (
                  <a
                    key={text}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`${className} hover:text-ink transition-colors`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={text} className={className}>
                    {content}
                  </div>
                );
              })}
            </address>

            <div className="mt-10 p-5 card">
              <p className="t-label mb-3">
                Waktu balas
              </p>
              <p className="text-sm text-ink-muted">
                Biasanya di hari yang sama, paling lambat 1×24 jam di hari kerja.
                Kalau mendesak, lebih cepat lewat WhatsApp.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="t-label mb-2 block"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="Nama Anda"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="t-label mb-2 block"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="t-label mb-2 block"
                >
                  Perihal
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-input"
                  placeholder="Misal: Pembuatan website sekolah"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="t-label mb-2 block"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  className="form-input resize-none"
                  rows={5}
                  placeholder="Apa yang mau dibuat atau diperbaiki, kira-kira kapan, dan budget kalau sudah ada."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                <Send size={15} />
                {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
              </button>

              {feedback && (
                <p
                  className={`t-small rounded-md px-4 py-3 ${
                    feedback.type === "success"
                      ? "bg-success-tint text-success"
                      : "bg-danger-tint text-danger"
                  }`}
                >
                  {feedback.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
