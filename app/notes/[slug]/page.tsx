import Link from "next/link";
import { notFound } from "next/navigation";
import DemoNotice from "@/components/DemoNotice";
import { notes } from "@/content/notes";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: `${notes.find((n) => n.slug === slug)?.title} — Jeremiah Bankole` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();
  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
      <Link href="/notes" className="self-start font-label text-label-md text-light-primary hover:underline">Back to all notes</Link>
      <header className="flex flex-col gap-gutter-md">
        <DemoNotice />
        <p className="font-mono text-mono-sm text-light-on-surface-variant">{note.meta}</p>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-balance">{note.title}</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant">{note.intro}</p>
      </header>
      {note.sections.map((s) => (
        <section key={s.heading} className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md">{s.heading}</h2>
          <p className="font-body text-body-lg text-light-on-surface-variant">{s.body}</p>
          {s.code && (
            <pre className="overflow-x-auto rounded-md bg-light-inverse-surface text-light-inverse-on-surface p-gutter-lg font-mono text-mono-md"><code>{s.code}</code></pre>
          )}
        </section>
      ))}
    </main>
  );
}
