import Link from "next/link";
import { projects } from "@/content/projects";

export default function ProjectCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
      {projects.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="group block overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline">
          <img src={`/${p.slug}/cover.png`} alt={`${p.title} preview`} className="w-full aspect-video object-cover" />
          <div className="p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-md group-hover:underline">{p.title}</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">{p.summary}</p>
            <p className="font-mono text-mono-sm text-light-secondary">{p.stack}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
