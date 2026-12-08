"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { profileData } from "@/data";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateAndSanitizeContact,
} from "@/lib/sanitize";

export function ContactSection() {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState("landing-page");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [readyLinks, setReadyLinks] = useState<{
    waUrl: string;
    mailUrl: string;
    channel: "whatsapp" | "email";
  } | null>(null);

  const topicLabels: Record<string, string> = {
    "landing-page":
      locale === "id"
        ? "Landing Page + WhatsApp Booking (Tutor/Madrasah)"
        : "Landing Page + WhatsApp Booking (Tutor/Madrasah)",
    "web-ai-collab":
      locale === "id"
        ? "Kolaborasi Web / AI Engineering"
        : "Web / AI Engineering Collaboration",
    "video-editing":
      locale === "id"
        ? "Add-on Video Editing & Dokumentasi"
        : "Video Editing & Documentation Add-on",
  };

  const validateAndPrepare = (channel: "whatsapp" | "email") => {
    setErrorMsg(null);

    const result = validateAndSanitizeContact({
      name,
      organization,
      topic: topicLabels[topic] ?? topic,
      message,
      websiteHoneypot: honeypot,
    });

    if (!result.ok || !result.sanitized) {
      const errorMap = {
        spam:
          locale === "id"
            ? "Permintaan ditolak oleh filter keamanan."
            : "Request blocked by security filter.",
        name_required:
          locale === "id"
            ? "Nama minimal 2 karakter."
            : "Name must be at least 2 characters.",
        message_required:
          locale === "id"
            ? "Pesan tidak boleh kosong."
            : "Message cannot be empty.",
        message_too_short:
          locale === "id"
            ? "Pesan minimal 10 karakter agar konteks jelas."
            : "Please write at least 10 characters for clear context.",
      };
      setErrorMsg(errorMap[result.errorKey ?? "message_required"]);
      return null;
    }

    const waUrl = buildWhatsAppUrl(profileData.whatsappUrl, result.sanitized);
    const mailUrl = buildMailtoUrl(profileData.emailUrl, result.sanitized);
    setReadyLinks({ waUrl, mailUrl, channel });
    return { waUrl, mailUrl };
  };

  const handleSubmitWhatsApp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const urls = validateAndPrepare("whatsapp");
    if (!urls) return;
    window.open(urls.waUrl, "_blank", "noopener,noreferrer");
  };

  const handleSendEmail = () => {
    const urls = validateAndPrepare("email");
    if (!urls) return;
    window.location.href = urls.mailUrl;
  };

  return (
    <section id="contact" className="border-b border-hairline py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow={locale === "id" ? "Kontak / MEET ME" : "Contact / MEET ME"}
          title={
            locale === "id"
              ? "Mari berdiskusi secara terarah."
              : "Let's connect with clear intent."
          }
          subtitle={t(profileData.availability)}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-3 border border-hairline bg-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {locale === "id" ? "Kontak Langsung" : "Direct Channels"}
              </p>

              <a
                href={profileData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 border border-accent/40 bg-canvas px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      WhatsApp
                    </span>
                    <span className="block truncate">{profileData.whatsappDisplay}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={profileData.emailUrl}
                className="flex items-center justify-between gap-3 border border-hairline bg-canvas px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Email
                    </span>
                    <span className="block truncate">{profileData.email}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 border border-hairline bg-canvas px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    LinkedIn
                  </span>
                  <span className="block truncate">linkedin.com/in/ammrdzakwan</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-start gap-3 border border-hairline bg-elevated/50 p-4 text-xs leading-relaxed text-ink-secondary">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <p>{t(profileData.contactNote)}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmitWhatsApp}
              noValidate
              className="space-y-5 border border-hairline bg-elevated p-6 sm:p-8"
            >
              {/* Honeypot anti-spam field (hidden from human users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website-hp">Website</label>
                <input
                  id="website-hp"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-secondary"
                  >
                    {locale === "id" ? "Nama *" : "Name *"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      locale === "id" ? "Nama lengkap Anda" : "Your full name"
                    }
                    className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-secondary"
                  >
                    {locale === "id" ? "Lembaga / Peran" : "Organization / Role"}
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    maxLength={100}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={
                      locale === "id"
                        ? "Contoh: Madrasah / Tim Produk"
                        : "e.g., Madrasah / Product Team"
                    }
                    className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-secondary"
                >
                  {locale === "id" ? "Keperluan" : "Topic"}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="landing-page">
                    {topicLabels["landing-page"]}
                  </option>
                  <option value="web-ai-collab">
                    {topicLabels["web-ai-collab"]}
                  </option>
                  <option value="video-editing">
                    {topicLabels["video-editing"]}
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-secondary"
                >
                  {locale === "id" ? "Ringkasan Kebutuhan *" : "Brief Message *"}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={1200}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    locale === "id"
                      ? "Ceritakan singkat tujuan proyek, target audiens, atau pertanyaan Anda..."
                      : "Briefly describe your project goal, target audience, or question..."
                  }
                  className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
              </div>

              {errorMsg ? (
                <p role="alert" className="font-mono text-xs text-accent">
                  {errorMsg}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-xs font-semibold uppercase tracking-wider text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === "id"
                      ? "Kirim via WhatsApp"
                      : "Send via WhatsApp"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="inline-flex items-center gap-2 border border-hairline bg-canvas px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === "id" ? "Kirim via Email" : "Send via Email"}
                  </span>
                </button>
              </div>

              <p className="font-mono text-[11px] text-ink-muted">
                {locale === "id"
                  ? "Pesan divalidasi & disanitasi sebelum membuka WhatsApp/Email · Tanpa pelacak"
                  : "Message is validated & sanitized before opening WhatsApp/Email · Zero trackers"}
              </p>

              {readyLinks ? (
                <div className="mt-4 border border-accent/50 bg-canvas p-4">
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {readyLinks.channel === "whatsapp"
                      ? locale === "id"
                        ? "Pesan WhatsApp siap dikirim. Jika tab baru tidak terbuka otomatis, klik tautan di bawah:"
                        : "WhatsApp message ready. If a new tab did not open, use the link below:"
                      : locale === "id"
                        ? "Draf Email siap dikirim. Jika aplikasi email tidak terbuka, klik tautan di bawah:"
                        : "Email draft ready. If your mail app did not open, use the link below:"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs">
                    <a
                      href={readyLinks.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-accent/50 px-3 py-1.5 text-accent hover:bg-accent/10"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={readyLinks.mailUrl}
                      className="inline-flex items-center gap-1 border border-hairline px-3 py-1.5 text-ink hover:border-accent hover:text-accent"
                    >
                      <span>Email</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
