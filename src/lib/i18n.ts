import type { Locale, LocalizedText } from "@/types/portfolio";

export function pickText(text: LocalizedText, locale: Locale): string {
  return locale === "en" ? text.en : text.id;
}
