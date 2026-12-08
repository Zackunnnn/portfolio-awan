import type { ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "azzamart",
    period: "Des 2026 – Sekarang",
    organization: "AzzamArt Family",
    role: {
      id: "Media, Dokumentasi & Web Prototype",
      en: "Media, Documentation & Web Prototype",
    },
    summary: {
      id: "Mengelola video editing, publikasi Instagram @azzamartfamily sesuai izin wali A/B/C, serta mengembangkan prototipe web dengan integrasi spreadsheet/AI.",
      en: "Managing video editing and @azzamartfamily Instagram publishing under A/B/C guardian consent tiers, plus building a spreadsheet/AI-integrated web prototype.",
    },
    highlights: [
      {
        id: "Kepatuhan izin wali kategori A/B/C pada setiap rilisan media",
        en: "Guardian consent A/B/C compliance across media releases",
      },
      {
        id: "Prototipe website terhubung alur spreadsheet/AI",
        en: "Website prototype connected to spreadsheet/AI workflows",
      },
    ],
  },
  {
    id: "esq-intern",
    period: "Des 2026",
    organization: "ESQ — Divisi IT (Magang)",
    role: {
      id: "IT Intern · AI Voice & FastAPI",
      en: "IT Intern · AI Voice & FastAPI",
    },
    summary: {
      id: "Mengembangkan prototipe voice cloning Pak Ary untuk laporan TalentDNA menggunakan VoxCPM2 + LoRA dan API FastAPI.",
      en: "Developed a Pak Ary voice cloning prototype for TalentDNA reports using VoxCPM2 + LoRA and a FastAPI backend.",
    },
    highlights: [
      {
        id: "Alur Talent Chat→Voice dan Report→Voice (milestone 8 Des 2026)",
        en: "Talent Chat→Voice & Report→Voice pipelines (Dec 8, 2026 milestone)",
      },
      {
        id: "Output suara live masih menggunakan mock untuk pengujian aman",
        en: "Live audio output remains mocked for safe integration testing",
      },
    ],
  },
  {
    id: "asah-dicoding",
    period: "2026",
    organization: "Dicoding ASAH · Capstone A26-CS090",
    role: {
      id: "AI Engineering Cohort & Ketua Tim HOWL",
      en: "AI Engineering Cohort & HOWL Team Lead",
    },
    summary: {
      id: "Mengikuti jalur AI Engineering sekaligus memimpin tim capstone A26-CS090 membangun dashboard UMKM HOWL hingga staging live.",
      en: "Completed AI Engineering cohort track while leading Capstone A26-CS090 team building the HOWL MSME dashboard to live staging.",
    },
    highlights: [
      {
        id: "PR #23 merged ke staging pada 7 Desember 2026",
        en: "PR #23 merged to staging on December 7, 2026",
      },
    ],
  },
  {
    id: "uag-cs",
    period: "2023 – Target 2027",
    organization: "Universitas Ary Ginanjar",
    role: {
      id: "Mahasiswa S1 Ilmu Komputer (Semester 7)",
      en: "B.Sc. Computer Science Student (Semester 7)",
    },
    summary: {
      id: "Menempuh studi sarjana Ilmu Komputer dengan fokus penelitian skripsi klasifikasi TB chest X-ray (Bab 3 lengkap 7 Des 2026).",
      en: "Pursuing undergraduate Computer Science studies with thesis research on TB chest X-ray classification (Chapter 3 complete Dec 7, 2026).",
    },
    highlights: [
      {
        id: "Gamma Correction + CLAHE Bayesian Optimization + EfficientNetV2",
        en: "Gamma Correction + CLAHE Bayesian Optimization + EfficientNetV2",
      },
    ],
  },
];
