import Link from "next/link";

export default function Footer() {
  return (
<footer className="border-t border-light-outline-variant bg-light-surface-container-low">
<div className="max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
<div className="flex flex-col gap-gutter-xs">
<p className="font-label text-label-md text-light-on-surface">
Jeremiah Bankole
</p>
<p className="font-body text-body-sm text-light-on-surface-variant">
{"Software Developer · Nigeria & Remote"}
</p>
</div>
<nav aria-label="Footer" className="flex flex-wrap items-center gap-gutter-lg">
<Link href="/" className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface">
Home
</Link>
<Link href="/projects" className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface">
Projects
</Link>
<Link href="/about" className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface">
About
</Link>
<Link href="/contact" className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface">
Contact
</Link>
<span className="text-light-outline-variant" aria-hidden="true">
·
</span>
<a href="https://techgeek-zeta.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:underline">TechGeek</a>
<a href="mailto:jeremiahiasngu@gmail.com" className="font-mono text-mono-sm text-light-primary hover:underline">
jeremiahiasngu@gmail.com
</a>
</nav>
</div>
</footer>
  );
}
