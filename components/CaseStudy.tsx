import Link from "next/link";
import type { Project } from "@/content/projects";

const h2 = "font-headline text-headline-lg";
const text = "font-body text-body-md text-light-on-surface-variant";
const card = "rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-xs";

export default function CaseStudy(p: Project) {
  const { facts, features, parts, decisions, plans, shots } = p;
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-section-lg">
      <header className="flex flex-col gap-gutter-lg">
        <Link href="/projects" className="self-start font-label text-label-md text-light-primary hover:underline">Back to all projects</Link>
        <h1 className="font-display text-display-md-mobile md:text-display-lg">{p.title}</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">{p.intro}</p>
        <a href={p.live} className="self-start rounded bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-lg">Visit live app</a>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant">
          {facts.map(([k, v]) => (<div key={k}><dt className="font-label text-label-sm text-light-on-surface-variant">{k}</dt><dd className="font-label text-label-md">{v}</dd></div>))}
        </dl>
        <img src={`/${p.slug}/cover.png`} alt={`${p.title} preview`} className="w-full rounded-md" />
      </header>
      <section className="flex flex-col gap-gutter-md max-w-prose">
        <h2 className={h2}>The problem</h2>
        <p className={text}>{p.problem}</p>
      </section>
      <section className="flex flex-col gap-gutter-lg">
        <h2 className={h2}>What it does</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {features.map(([t, d]) => (<div key={t} className={card}><h3 className="font-headline text-headline-sm">{t}</h3><p className={text}>{d}</p></div>))}
        </div>
      </section>
      <section className="flex flex-col gap-gutter-lg">
        <h2 className={h2}>Architecture</h2>
        <ol className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md">
          {parts.map(([t, d]) => (<li key={t} className={card}><h3 className="font-headline text-headline-sm">{t}</h3><p className={text}>{d}</p></li>))}
        </ol>
      </section>
      <section className="flex flex-col gap-gutter-lg">
        <h2 className={h2}>Engineering decisions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {decisions.map(([t, d]) => (<div key={t} className={card}><h3 className="font-headline text-headline-sm">{t}</h3><p className={text}>{d}</p></div>))}
        </div>
      </section>
      {plans && (
      <section className="flex flex-col gap-gutter-lg">
        <h2 className={h2}>Plans</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body text-body-md">
            <thead><tr>{["Plan", "Per month", "Emails per month", "Templates", "Ads"].map((h) => (<th key={h} className="p-gutter-sm border-b border-light-outline">{h}</th>))}</tr></thead>
            <tbody>{plans.map((r) => (<tr key={r[0]}>{r.map((c, i) => (<td key={i} className="p-gutter-sm border-b border-light-outline-variant">{c}</td>))}</tr>))}</tbody>
          </table>
        </div>
      </section>
      )}
      <section className="flex flex-col gap-gutter-lg">
        <h2 className={h2}>Screens</h2>
        {shots.map(([f, caption]) => (
          <figure key={f} className="flex flex-col gap-gutter-sm">
            <img src={`/${p.slug}/${f}.png`} alt={caption} className="w-full rounded-md border border-light-outline-variant" />
            <figcaption className={text}>{caption}</figcaption>
          </figure>
        ))}
      </section>
      <Link href="/contact" className="self-center rounded bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-lg">Discuss a similar project</Link>
    </main>
  );
}
