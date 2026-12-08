import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data";
import { WorkDetailClient } from "@/components/sections/WorkDetailClient";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Not Found" };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.summary.en,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <WorkDetailClient project={project} />;
}
