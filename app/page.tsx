import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "Jeremiah Bankole — Software Developer" };

export default function Page() {
  return (
<main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-section-lg">
<section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
<div className="lg:col-span-8 flex flex-col items-start gap-gutter-lg">
<span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
<span className="material-symbols-outlined text-light-secondary text-body-sm" aria-hidden="true">
fiber_manual_record
</span>
<span className="font-label text-label-md">
{"Open to roles and freelance work"}
</span>
</span>
<h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
Full-stack systems built for speed, reliability, and clear ownership.
</h1>
<p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
I'm Jeremiah Bankole, a full-stack software developer with 3+ years building web applications with React, Next.js and Node.js for startups and small businesses.
</p>
<div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
<Link href="/projects" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
<span className="font-label text-label-lg">
View case studies
</span>
<span className="material-symbols-outlined text-body-lg" aria-hidden="true">
arrow_forward
</span>
</Link>
<Link href="/about" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low hover:border-light-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
<span className="font-label text-label-lg">
Explore experience
</span>
</Link>
</div>
</div>
<div className="lg:col-span-4">
<div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm">
<div role="img" aria-label="Jeremiah Bankole" className="w-full aspect-square flex items-center justify-center rounded bg-light-surface-container font-display text-display-lg text-light-primary">
    <img src="/jeremiah.png" alt="Jeremiah's Professional Shot" />
</div>
<div className="pt-gutter-md px-gutter-sm pb-gutter-xs flex items-center justify-between gap-gutter-md">
<div>
<p className="font-label text-label-md text-light-on-surface">
Nigeria · Remote
</p>
<p className="font-mono text-mono-sm text-light-on-surface-variant">
React · Next.js · Node.js
</p>
</div>
<span className="font-mono text-mono-sm text-light-primary tabular-nums">
3+ yrs
</span>
</div>
</div>
</div>
</section>
<section aria-label="Engineering impact metrics" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
<div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<span className="font-display text-display-md text-light-primary tabular-nums">
6+
</span>
<p className="font-body text-body-md text-light-on-surface-variant">
Production-ready web applications built and deployed.
</p>
</div>
<div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<span className="font-display text-display-md text-light-primary tabular-nums">
90+
</span>
<p className="font-body text-body-md text-light-on-surface-variant">
Google PageSpeed scores across multiple projects.
</p>
</div>
<div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<span className="font-display text-display-md text-light-primary tabular-nums">
40%
</span>
<p className="font-body text-body-md text-light-on-surface-variant">
Performance improvement of up to 40% through Next.js SSR and frontend optimization.
</p>
</div>
</section>
<section className="flex flex-col gap-gutter-lg">
<h2 className="font-headline text-headline-lg">Selected work</h2>
<ProjectCard />
</section>
<section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
<div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
<div className="flex flex-col gap-gutter-md">
<h2 className="font-headline text-headline-md text-light-on-surface">
How we can work together
</h2>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
{" I work with teams and business owners in two ways: joining as a developer or delivering a freelance project. "}
</p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-light-outline-variant">
<div className="flex flex-col gap-gutter-xs">
<h3 className="font-headline text-headline-sm text-light-on-surface">
Developer Roles
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Frontend and full-stack delivery across React, Next.js, Node.js and MongoDB.
</p>
</div>
<div className="flex flex-col gap-gutter-xs">
<h3 className="font-headline text-headline-sm text-light-on-surface">
Freelance Projects
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Web applications, business websites, integrations and workflow automation.
</p>
</div>
</div>
</div>

{/* <Link href="/contact" className="self-center px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg">
Start a conversation
</Link> */}
<blockquote className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                    <p className="font-body text-body-lg text-light-on-surface text-pretty">
                        {" \"Jeremiah took the time to understand how our business works, then delivered a tool our team could use straight away.\" "}
                    </p>
                    <footer className="flex items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                        <div>
                            <p className="font-label text-label-md text-light-on-surface">
                                Client - Name Withheld
                            </p>
                            {/* <p className="font-body text-body-sm text-light-on-surface-variant">
                                VP of Engineering, Northstar
                            </p> */}
                        </div>
                        <Link href="/contact" className="font-label text-label-md text-light-primary hover:underline">
                            Start a conversation
                        </Link>
                    </footer>
                </blockquote>
</section>
<section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-md">
<h2 className="font-headline text-headline-lg">TechGeek</h2>
<p className="font-body text-body-lg text-light-on-surface-variant">I founded TechGeek to help businesses with custom software, automation and practical AI, and to make technology easier to learn.</p>
<a href="https://techgeek-zeta.vercel.app" target="_blank" rel="noopener noreferrer" className="self-start rounded bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-lg">Visit TechGeek</a>
</section>
{/* <section className="flex flex-col gap-gutter-lg">
<h2 className="font-headline text-headline-lg">What clients say</h2>
<figure className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-xl flex flex-col gap-gutter-md">
<blockquote className="font-body text-body-lg">“Jeremiah took the time to understand how our business works, then delivered a tool our team could use straight away.”</blockquote>
<figcaption className="font-label text-label-md text-light-on-surface-variant">Small business client, name withheld · Sample testimonial</figcaption>
</figure>
</section> */}
</main>
  );
}
