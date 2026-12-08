import type { ProjectItem, PrototypeItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    slug: "howl",
    index: "01",
    title: "HOWL",
    category: {
      id: "Capstone · Dashboard UMKM",
      en: "Capstone · MSME Dashboard",
    },
    role: {
      id: "Ketua Tim Capstone A26-CS090 (Asah x Dicoding)",
      en: "Team Lead, Capstone A26-CS090 (Asah x Dicoding)",
    },
    period: "2026",
    statusBadge: {
      id: "Staging Live · 7 Des 2026",
      en: "Staging Live · Dec 7, 2026",
    },
    honestStatus: {
      id: "PR #23 telah di-merge ke branch staging pada 7 Desember 2026. Demo staging dapat diakses secara publik.",
      en: "PR #23 merged into staging on December 7, 2026. Public staging demo is accessible.",
    },
    summary: {
      id: "Dashboard analitik dan operasional untuk membantu pelaku UMKM membaca metrik usaha secara terstruktur.",
      en: "Analytics and operational dashboard designed to help MSME owners read business metrics clearly.",
    },
    problem: {
      id: "Pelaku UMKM sering kesulitan merangkum data penjualan dan operasional harian menjadi tampilan yang ringkas dan mudah ditindaklanjuti.",
      en: "MSME operators often struggle to consolidate daily sales and operational records into a concise, actionable view.",
    },
    approach: {
      id: "Memimpin koordinasi tim lintas peran pada Capstone A26-CS090 Asah x Dicoding, menyusun arsitektur dashboard modular, serta mengawal integrasi fitur hingga merge PR #23 ke staging.",
      en: "Led cross-functional coordination for Capstone A26-CS090 (Asah x Dicoding), structured the modular dashboard architecture, and drove integration through PR #23 merge to staging.",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Git Workflow"],
    evidence: [
      {
        id: "PR #23 merged ke staging — 7 Desember 2026",
        en: "PR #23 merged to staging — December 7, 2026",
      },
      {
        id: "Demo staging aktif di howl.anggimaulana.my.id",
        en: "Active staging demo at howl.anggimaulana.my.id",
      },
    ],
    links: [
      {
        label: { id: "Buka Demo Staging", en: "Open Staging Demo" },
        href: "https://howl.anggimaulana.my.id",
        external: true,
      },
    ],
    featured: true,
  },
  {
    slug: "luvira",
    index: "02",
    title: "Luvira",
    category: {
      id: "Produksi · Web Bisnis Kaus Kaki",
      en: "Production · Socks Commerce Web",
    },
    role: {
      id: "Web Developer",
      en: "Web Developer",
    },
    period: "2026",
    statusBadge: {
      id: "Live Terverifikasi · 5 Des 2026",
      en: "Verified Live · Dec 5, 2026",
    },
    honestStatus: {
      id: "Perbaikan tampilan harga+ dan bagian nasihat telah terverifikasi live di luvira.id pada 5 Desember 2026.",
      en: "Price+ display and advice section fixes verified live on luvira.id as of December 5, 2026.",
    },
    summary: {
      id: "Pengembangan dan pemeliharaan situs web bisnis kaus kaki Luvira dengan fokus kejelasan katalog dan informasi harga.",
      en: "Development and maintenance of the Luvira socks business website, focused on catalog clarity and pricing presentation.",
    },
    problem: {
      id: "Pengunjung membutuhkan penyajian harga+ dan informasi panduan/nasihat produk yang akurat serta konsisten di halaman live.",
      en: "Visitors needed accurate, consistent presentation of price+ details and product guidance on the live storefront.",
    },
    approach: {
      id: "Melakukan perbaikan langsung pada komponen harga+ dan bagian nasihat, lalu memverifikasi hasil render secara langsung di domain produksi.",
      en: "Implemented targeted fixes on the price+ display and advice section, followed by live verification on the production domain.",
    },
    techStack: ["Web Frontend", "Responsive UI", "Production QA"],
    evidence: [
      {
        id: "Perbaikan harga+ & nasihat terverifikasi live — 5 Desember 2026",
        en: "Price+ & advice fixes verified live — December 5, 2026",
      },
      {
        id: "Repositori GitHub bersifat privat (tidak ditautkan ke publik)",
        en: "GitHub repository is private (intentionally not linked publicly)",
      },
    ],
    links: [
      {
        label: { id: "Kunjungi luvira.id", en: "Visit luvira.id" },
        href: "https://luvira.id",
        external: true,
      },
    ],
    featured: true,
  },
  {
    slug: "esq-talentdna-voice",
    index: "03",
    title: "ESQ TalentDNA Voice",
    category: {
      id: "Magang IT · AI Voice Prototyping",
      en: "IT Internship · AI Voice Prototyping",
    },
    role: {
      id: "IT Intern — AI & FastAPI Backend",
      en: "IT Intern — AI & FastAPI Backend",
    },
    period: "Des 2026",
    statusBadge: {
      id: "Prototipe (Suara Live Mock) · 8 Des 2026",
      en: "Prototype (Mock Live Voice) · Dec 8, 2026",
    },
    honestStatus: {
      id: "Alur API FastAPI untuk Talent Chat→Voice dan Report→Voice selesai pada milestone 8 Desember 2026. Catatan jujur: output suara live saat ini masih menggunakan mock.",
      en: "FastAPI pipeline for Talent Chat→Voice and Report→Voice reached milestone on December 8, 2026. Honest note: live audio output currently uses a mock.",
    },
    summary: {
      id: "Eksperimen voice cloning Pak Ary untuk pembacaan laporan TalentDNA berbasis VoxCPM2 + LoRA dan layanan API FastAPI.",
      en: "Voice cloning prototype of Pak Ary for TalentDNA reports powered by VoxCPM2 + LoRA and a FastAPI service.",
    },
    problem: {
      id: "Menghubungkan laporan TalentDNA dan interaksi chat menjadi pengalaman audio yang personal melalui arsitektur API yang terstruktur.",
      en: "Bridging TalentDNA reports and conversational chat into a personalized audio flow through a clean API architecture.",
    },
    approach: {
      id: "Merancang endpoint FastAPI untuk dua jalur utama: Talent Chat→Voice dan Report→Voice dengan fondasi model VoxCPM2 + LoRA, sembari menjaga lapisan mock agar integrasi frontend/backend dapat diuji aman.",
      en: "Built FastAPI endpoints for two core pipelines—Talent Chat→Voice and Report→Voice—on top of VoxCPM2 + LoRA foundations, with an explicit mock layer for safe integration testing.",
    },
    techStack: ["Python", "FastAPI", "VoxCPM2", "LoRA", "REST API"],
    evidence: [
      {
        id: "Milestone Talent Chat→Voice + Report→Voice — 8 Desember 2026",
        en: "Talent Chat→Voice + Report→Voice milestone — December 8, 2026",
      },
      {
        id: "Status transparan: suara live masih menggunakan mock",
        en: "Transparent status: live voice synthesis is currently mocked",
      },
    ],
    links: [],
    featured: true,
  },
  {
    slug: "azzamart-family",
    index: "04",
    title: "AzzamArt Family",
    category: {
      id: "Media, Dokumentasi & Web Prototype",
      en: "Media, Documentation & Web Prototype",
    },
    role: {
      id: "Media, Dokumentasi & Developer",
      en: "Media, Documentation & Developer",
    },
    period: "Sejak Des 2026",
    statusBadge: {
      id: "Aktif · Sejak Des 2026",
      en: "Active · Since Dec 2026",
    },
    honestStatus: {
      id: "Produksi video & pengelolaan Instagram @azzamartfamily berjalan dengan izin wali kategori A/B/C. Website berada pada tahap prototipe dengan integrasi spreadsheet/AI.",
      en: "Video editing and @azzamartfamily Instagram management are active with guardian consent tiers A/B/C. Website is in prototype stage with spreadsheet/AI integration.",
    },
    summary: {
      id: "Pengelolaan dokumentasi visual, video editing, dan prototipe web terintegrasi spreadsheet/AI untuk komunitas AzzamArt Family.",
      en: "Visual documentation, video editing, and a spreadsheet/AI-integrated web prototype for AzzamArt Family.",
    },
    problem: {
      id: "Menjaga publikasi media anak tetap aman sesuai izin wali sekaligus menyiapkan alur pencatatan/prototipe web yang ringan dikelola.",
      en: "Keeping youth media publishing compliant with guardian consent tiers while preparing a lightweight web workflow.",
    },
    approach: {
      id: "Menerapkan klasifikasi izin wali A/B/C pada alur editing & publikasi Instagram @azzamartfamily, serta membangun prototipe website yang terhubung ke spreadsheet/AI.",
      en: "Applied A/B/C guardian consent governance to editing and Instagram publishing (@azzamartfamily), alongside a web prototype connected to spreadsheet/AI workflows.",
    },
    techStack: ["Video Editing", "Instagram @azzamartfamily", "Web Prototype", "Spreadsheet/AI"],
    evidence: [
      {
        id: "Tata kelola publikasi berdasarkan izin wali A/B/C",
        en: "Publishing governance aligned with guardian consent tiers A/B/C",
      },
      {
        id: "Prototipe website + integrasi spreadsheet/AI",
        en: "Website prototype + spreadsheet/AI integration",
      },
    ],
    links: [],
    featured: true,
  },
  {
    slug: "tb-xray-thesis",
    index: "05",
    title: "TB Chest X-Ray Classification",
    category: {
      id: "Skripsi · Computer Vision Medis",
      en: "Undergraduate Thesis · Medical CV",
    },
    role: {
      id: "Peneliti (Mahasiswa S1 Ilmu Komputer)",
      en: "Researcher (B.Sc. CS Undergraduate)",
    },
    period: "2026 – 2027",
    statusBadge: {
      id: "Bab 3 Lengkap · 7 Des 2026",
      en: "Chapter 3 Complete · Dec 7, 2026",
    },
    honestStatus: {
      id: "Metodologi penelitian (Bab 3) telah lengkap per 7 Desember 2026. Pengujian akhir belum dilakukan sehingga belum ada klaim angka akurasi atau hasil eksperimen.",
      en: "Research methodology (Chapter 3) completed as of December 7, 2026. Final experiments are pending; no accuracy metrics or results are claimed yet.",
    },
    summary: {
      id: "Optimasi prapemrosesan Gamma Correction + CLAHE menggunakan Bayesian Optimization untuk klasifikasi citra X-ray Tuberkulosis berbasis EfficientNetV2.",
      en: "Optimizing Gamma Correction + CLAHE preprocessing via Bayesian Optimization for Tuberculosis chest X-ray classification with EfficientNetV2.",
    },
    problem: {
      id: "Variasi kontras dan pencahayaan pada citra radiografi dada dapat memengaruhi kualitas fitur visual sebelum masuk ke arsitektur klasifikasi.",
      en: "Contrast and illumination variance in chest radiographs can degrade visual feature clarity prior to classification.",
    },
    approach: {
      id: "Mengombinasikan Gamma Correction dan CLAHE dengan parameter yang dituning menggunakan Bayesian Optimization sebelum pelatihan model EfficientNetV2.",
      en: "Combined Gamma Correction and CLAHE with hyperparameters tuned via Bayesian Optimization ahead of EfficientNetV2 classification.",
    },
    techStack: ["Python", "EfficientNetV2", "CLAHE", "Gamma Correction", "Bayesian Optimization"],
    evidence: [
      {
        id: "Dokumen Bab 3 lengkap — 7 Desember 2026",
        en: "Chapter 3 methodology document completed — December 7, 2026",
      },
      {
        id: "Tidak ada klaim akurasi sebelum eksperimen selesai",
        en: "No accuracy claims made prior to completed experiments",
      },
    ],
    links: [],
    featured: true,
  },
];

export const prototypesData: PrototypeItem[] = [
  {
    id: "surah-al-fil",
    title: "Surah Al-Fil Interactive",
    category: { id: "Prototipe Edukasi", en: "Educational Prototype" },
    summary: {
      id: "Eksplorasi antarmuka belajar interaktif untuk memahami kisah dan ayat Surah Al-Fil.",
      en: "Interactive learning interface exploration for studying Surah Al-Fil.",
    },
    tags: ["Interactive UI", "Islamic EdTech"],
  },
  {
    id: "avastudio",
    title: "Avastudio",
    category: { id: "Eksplorasi Studio Web", en: "Web Studio Exploration" },
    summary: {
      id: "Prototipe konsep antarmuka studio kreatif dengan tata letak editorial.",
      en: "Creative studio interface concept prototype with editorial layout.",
    },
    tags: ["Frontend", "Editorial UI"],
  },
  {
    id: "morarepublic",
    title: "MoraRepublic · MarTech Hackathon",
    category: { id: "Hackathon", en: "Hackathon" },
    summary: {
      id: "Prototipe solusi teknologi pemasaran yang dikembangkan dalam format hackathon.",
      en: "Marketing technology solution prototype built under hackathon constraints.",
    },
    tags: ["MarTech", "Rapid Prototyping"],
  },
  {
    id: "rps-cv",
    title: "Rock Paper Scissors CV",
    category: { id: "Computer Vision", en: "Computer Vision" },
    summary: {
      id: "Prototipe pengenalan gestur tangan batu-gunting-kertas berbasis computer vision.",
      en: "Hand-gesture recognition prototype for rock-paper-scissors using computer vision.",
    },
    tags: ["Computer Vision", "Python"],
  },
];
