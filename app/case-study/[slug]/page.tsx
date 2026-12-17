import Link from "next/link";
import { notFound } from "next/navigation";
import DemoNotice from "@/components/DemoNotice";
import { caseStudies } from "@/content/caseStudies";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: `Case Study: ${caseStudies.find((c) => c.slug === slug)?.title} — Jeremiah Bankole` };
}

const card = "border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs";
const h2 = "font-headline text-headline-lg";
const muted = "font-body text-body-md text-light-on-surface-variant";

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-section-lg">
      <section className="flex flex-col gap-gutter-lg">
        <Link href="/projects" className="self-start font-label text-label-md text-light-primary hover:underline">Back to all projects</Link>
        <DemoNotice />
        <div className="flex flex-col gap-gutter-md max-w-prose">
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-balance">{study.title}</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">{study.intro}</p>
        </div>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant">
          {study.facts.map(([k, v]) => (
            <div key={k}><dt className="font-label text-label-sm text-light-on-surface-variant">{k}</dt><dd className="font-label text-label-md">{v}</dd></div>
          ))}
        </dl>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {study.metrics.map(([v, k]) => (
          <div key={v} className={`${card} bg-light-surface-container-low`}>
            <span className="font-display text-display-md text-light-primary">{v}</span><p className={muted}>{k}</p>
          </div>
        ))}
      </section>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
        <div className="flex flex-col gap-gutter-md"><h2 className={h2}>The bottleneck</h2><p className={muted}>{study.problem}</p></div>
        <div className="flex flex-col gap-gutter-md">
          <h2 className={h2}>Key architectural trade-offs</h2>
          {study.tradeoffs.map(([t, d]) => (
            <div key={t} className={`${card} bg-light-surface-container-lowest`}><h3 className="font-headline text-headline-sm">{t}</h3><p className={muted}>{d}</p></div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-gutter-lg">
        <h2 className={h2}>System architecture</h2>
        <ol className={`${card} bg-light-surface-container-lowest grid grid-cols-1 md:grid-cols-4 !gap-gutter-lg`}>
          {study.stages.map(([t, d], i) => (
            <li key={t} className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-secondary">Stage {i + 1}</span><h3 className="font-headline text-headline-sm">{t}</h3><p className={muted}>{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={`${card} bg-light-surface-container-lowest md:flex-row md:items-center justify-between`}>
        <h2 className="font-headline text-headline-md">Working on something similar?</h2>
        <Link href="/contact" className="self-start px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">Discuss a project</Link>
      </section>
    </main>
  );
}
