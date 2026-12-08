import type { SkillGroup } from "@/types/portfolio";

export const skillsData: SkillGroup[] = [
  {
    id: "web",
    label: {
      id: "Rekayasa Web",
      en: "Web Engineering",
    },
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Responsive UI",
      "REST API Integration",
    ],
  },
  {
    id: "ai-backend",
    label: {
      id: "AI & Backend",
      en: "AI & Backend",
    },
    items: [
      "Python",
      "FastAPI",
      "EfficientNetV2",
      "CLAHE & Gamma Correction",
      "Bayesian Optimization",
      "VoxCPM2 + LoRA (Prototyping)",
      "Computer Vision",
    ],
  },
  {
    id: "media-workflow",
    label: {
      id: "Media & Alur Kerja",
      en: "Media & Workflow",
    },
    items: [
      "Video Editing",
      "Content Documentation",
      "Spreadsheet / AI Workflow",
      "Git & PR Review",
      "Bilingual Copy (ID/EN)",
    ],
  },
];
