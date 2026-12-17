import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "Projects — Jeremiah Bankole" };

export default function Page() {
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
      <h1 className="font-display text-display-md-mobile md:text-display-lg">Projects &amp; case studies</h1>
      <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">Products and client work I’ve built.</p>
      <ProjectCard />
      <Link href="/notes" className="self-start font-label text-label-md text-light-primary hover:underline">Technical notes</Link>
    </main>
  );
}
