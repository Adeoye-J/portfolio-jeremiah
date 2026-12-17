import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: `${projects.find((p) => p.slug === slug)?.title} case study — Jeremiah Bankole` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return <CaseStudy {...project} />;
}
