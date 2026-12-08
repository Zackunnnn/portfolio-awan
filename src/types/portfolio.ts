export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  external?: boolean;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  category: LocalizedText;
  role: LocalizedText;
  period: string;
  statusBadge: LocalizedText;
  honestStatus: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  approach: LocalizedText;
  techStack: string[];
  evidence: LocalizedText[];
  links: ProjectLink[];
  featured: boolean;
}

export interface PrototypeItem {
  id: string;
  title: string;
  category: LocalizedText;
  summary: LocalizedText;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  organization: string;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
}

export interface ServiceItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  audience: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  isUpsell?: boolean;
}

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  items: string[];
}

export interface ValueItem {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  monogram: string;
  location: string;
  university: string;
  semester: LocalizedText;
  graduationTarget: string;
  headline: LocalizedText;
  subheadline: LocalizedText;
  roleLine: LocalizedText;
  whoTitle: LocalizedText;
  whoBio: LocalizedText[];
  credentials: LocalizedText[];
  linkedinUrl: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  email: string;
  emailUrl: string;
  contactNote: LocalizedText;
  availability: LocalizedText;
}
