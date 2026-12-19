import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { Repo } from "@/components/Repo";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.name} — Deepak Sen` : "Project" };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return <Repo p={p} />;
}
