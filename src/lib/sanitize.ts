export interface ContactInput {
  name: string;
  organization: string;
  topic: string;
  message: string;
  websiteHoneypot?: string;
}

export interface SanitizedContact {
  name: string;
  organization: string;
  topic: string;
  message: string;
}

export interface SanitizedContactResult {
  ok: boolean;
  errorKey?: "spam" | "name_required" | "message_required" | "message_too_short";
  sanitized?: SanitizedContact;
}

const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAG_REGEX = /<[^>]*>?/gm;

export function stripUnsafeText(input: string, maxLength = 500): string {
  return input
    .replace(CONTROL_CHARS_REGEX, "")
    .replace(HTML_TAG_REGEX, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function validateAndSanitizeContact(
  raw: ContactInput
): SanitizedContactResult {
  if (raw.websiteHoneypot && raw.websiteHoneypot.trim().length > 0) {
    return { ok: false, errorKey: "spam" };
  }

  const name = stripUnsafeText(raw.name ?? "", 80);
  const organization = stripUnsafeText(raw.organization ?? "", 100);
  const topic = stripUnsafeText(raw.topic ?? "general", 60);
  const message = stripUnsafeText(raw.message ?? "", 1200);

  if (name.length < 2) {
    return { ok: false, errorKey: "name_required" };
  }

  if (message.length === 0) {
    return { ok: false, errorKey: "message_required" };
  }

  if (message.length < 10) {
    return { ok: false, errorKey: "message_too_short" };
  }

  return {
    ok: true,
    sanitized: {
      name,
      organization,
      topic,
      message,
    },
  };
}

function formatInquiryBody(sanitized: SanitizedContact): string {
  return [
    `Assalamualaikum Awan,`,
    `Nama: ${sanitized.name}`,
    sanitized.organization ? `Lembaga/Peran: ${sanitized.organization}` : null,
    `Keperluan: ${sanitized.topic}`,
    `Pesan: ${sanitized.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl(
  baseUrl: string,
  sanitized: SanitizedContact
): string {
  const text = formatInquiryBody(sanitized);
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(
  emailUrl: string,
  sanitized: SanitizedContact
): string {
  const subject = `[Portfolio Inquiry] ${sanitized.topic} — ${sanitized.name}`;
  const body = formatInquiryBody(sanitized);
  return `${emailUrl}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
