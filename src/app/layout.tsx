import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Awan — Muhammad Naufal Ammr Dzakwan | Web & AI Engineering",
    template: "%s | Awan",
  },
  description:
    "Portfolio Muhammad Naufal Ammr Dzakwan (Awan): AI Engineering Cohort Dicoding ASAH, Web Developer, dan mahasiswa S1 Ilmu Komputer Universitas Ary Ginanjar.",
  keywords: [
    "Muhammad Naufal Ammr Dzakwan",
    "Awan",
    "Web Developer",
    "AI Engineering",
    "Next.js",
    "FastAPI",
    "Portfolio",
    "Depok",
  ],
  authors: [{ name: "Muhammad Naufal Ammr Dzakwan" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    title: "Awan — Web & AI Engineering Portfolio",
    description:
      "Karya web, prototipe AI, dan layanan landing page dengan alur kerja yang jujur dan terstruktur.",
    siteName: "Portfolio Awan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Awan — Web & AI Engineering Portfolio",
    description:
      "Karya web, prototipe AI, dan layanan landing page dengan alur kerja yang jujur dan terstruktur.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${instrument.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
