import type { ServiceItem } from "@/types/portfolio";

export const servicesData: ServiceItem[] = [
  {
    id: "landing-whatsapp-booking",
    badge: {
      id: "Layanan Utama",
      en: "Core Service",
    },
    title: {
      id: "Landing Page + WhatsApp Booking",
      en: "Landing Page + WhatsApp Booking",
    },
    audience: {
      id: "Untuk tutor privat, madrasah, dan kelas anak Muslim di luar negeri",
      en: "For private tutors, madrasahs, and Muslim kids' classes abroad",
    },
    description: {
      id: "Halaman web cepat, ringan di ponsel, dwibahasa (ID/EN), dan langsung mengarahkan calon wali murid ke alur pendaftaran atau konsultasi WhatsApp yang rapi.",
      en: "Fast, mobile-first bilingual (ID/EN) web pages designed to guide parents smoothly into structured WhatsApp registration or trial-class booking.",
    },
    deliverables: [
      {
        id: "Struktur informasi program, jadwal zona waktu, dan profil pengajar yang jelas",
        en: "Clear program structure, timezone-friendly schedule, and teacher profile",
      },
      {
        id: "Tombol WhatsApp booking dengan template pesan otomatis yang sopan & terformat",
        en: "WhatsApp booking CTA with pre-formatted, polite inquiry templates",
      },
      {
        id: "Desain responsif, aksesibel, dan siap SEO dasar",
        en: "Responsive, accessible layout with clean SEO fundamentals",
      },
    ],
  },
  {
    id: "video-editing-upsell",
    badge: {
      id: "Add-On / Upsell",
      en: "Add-On / Upsell",
    },
    title: {
      id: "Video Editing & Dokumentasi Kelas",
      en: "Video Editing & Class Documentation",
    },
    audience: {
      id: "Pelengkap materi promosi dan dokumentasi kegiatan belajar",
      en: "Companion media for class promotion and learning highlights",
    },
    description: {
      id: "Pengeditan video pendek untuk profil kelas, cuplikan pembelajaran, atau konten sosial media agar calon orang tua langsung memahami suasana belajar.",
      en: "Short-form video editing for class introductions, learning highlights, and social reels so parents can immediately sense the classroom atmosphere.",
    },
    deliverables: [
      {
        id: "Cut, ritme, teks penjelas dwibahasa, dan penyesuaian rasio vertikal/lanskap",
        en: "Clean cuts, pacing, bilingual captions, and vertical/landscape formatting",
      },
      {
        id: "Alur publikasi yang menghormati batas privasi dan izin wali murid",
        en: "Publishing workflow that respects student privacy and guardian consent",
      },
    ],
    isUpsell: true,
  },
];
