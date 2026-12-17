"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  return (
<header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
<div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
<Link href="/" className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded">
<span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary font-mono text-mono-sm" aria-hidden="true">
JB
</span>
<span className="font-headline text-headline-sm text-light-on-surface">
Jeremiah Bankole
</span>
</Link>
<nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
<Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={pathname === "/" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
Home
</Link>
{" "}
<Link href="/projects" aria-current={pathname === "/projects" ? "page" : undefined} className={pathname === "/projects" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
Projects
</Link>
{" "}
<Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} className={pathname === "/about" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
About
</Link>
{" "}
<Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className={pathname === "/contact" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
Contact
</Link>
</nav>
<div className="flex items-center gap-gutter-md">
<Link href="/contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
<span className="font-label text-label-md">
Get in touch
</span>
</Link>
</div>
</div>
<nav aria-label="Primary" className="flex md:hidden justify-center gap-gutter-xl pb-gutter-sm">
<Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={pathname === "/" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
Home
</Link>
{" "}
<Link href="/projects" aria-current={pathname === "/projects" ? "page" : undefined} className={pathname === "/projects" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
Projects
</Link>
{" "}
<Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} className={pathname === "/about" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
About
</Link>
{" "}
<Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className={pathname === "/contact" ? "font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1" : "font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
Contact
</Link>
</nav>
</header>
  );
}
