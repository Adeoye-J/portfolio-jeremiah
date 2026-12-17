"use client";

import { useState } from "react";

const chip = (active: boolean) =>
  `inline-flex items-center px-gutter-md py-1.5 rounded-full transition-colors duration-state-change ease-state-change ${
    active
      ? "bg-light-primary text-light-on-primary"
      : "bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container hover:text-light-on-surface"
  }`;

export default function ContactView() {
  const [selected, setSelected] = useState("Full-time role");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setSent(false);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), type: selected }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      form.reset();
      setSent(true);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Your message didn’t send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
<main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-section-sm">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
<section className="lg:col-span-5 flex flex-col gap-gutter-lg">
<span className="self-start inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
<span className="material-symbols-outlined text-light-secondary text-body-sm" aria-hidden="true">
fiber_manual_record
</span>
<span className="font-label text-label-md">
{"Open to roles and freelance work"}
</span>
</span>
<div className="flex flex-col gap-gutter-sm">
<h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
Let's discuss your team or project.
</h1>
<p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
{" Whether you're hiring a software developer or scoping a project, send a short note and I'll reply by email. "}
</p>
</div>
<div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
<h2 className="font-headline text-headline-sm text-light-on-surface">
Availability details
</h2>
<dl className="flex flex-col gap-gutter-md">
<div className="flex items-start justify-between gap-gutter-md">
<dt className="font-label text-label-md text-light-on-surface-variant">
Full-time roles
</dt>
<dd className="font-body text-body-sm text-light-on-surface text-right">
Software developer · Remote
</dd>
</div>
<div className="flex items-start justify-between gap-gutter-md">
<dt className="font-label text-label-md text-light-on-surface-variant">
Freelance
</dt>
<dd className="font-body text-body-sm text-light-on-surface text-right tabular-nums">
Web apps, websites and automation
</dd>
</div>
<div className="flex items-start justify-between gap-gutter-md">
<dt className="font-label text-label-md text-light-on-surface-variant">
Time zone
</dt>
<dd className="font-mono text-mono-sm text-light-on-surface text-right tabular-nums">
WAT (UTC+1)
</dd>
</div>
</dl>
</div>
<div className="flex flex-col gap-gutter-sm">
<p className="font-label text-label-md text-light-on-surface-variant">
Direct channels
</p>
<div className="flex flex-col gap-gutter-xs">
<a href="mailto:jeremiahiasngu@gmail.com" className="inline-flex items-center gap-gutter-sm font-mono text-mono-md text-light-primary hover:underline">
<span className="material-symbols-outlined text-body-lg" aria-hidden="true">
mail
</span>
<span>
jeremiahiasngu@gmail.com
</span>
</a>
<span className="inline-flex items-center gap-gutter-sm font-mono text-mono-md text-light-on-surface-variant">
<span className="material-symbols-outlined text-body-lg" aria-hidden="true">
code
</span>
<span>
github.com/Adeoye-J
</span>
</span>
</div>
</div>
</section>
<section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl">
<form id="contact-form" className="flex flex-col gap-gutter-lg" onSubmit={submit}>
<div className="flex flex-col gap-gutter-xs">
<h2 className="font-headline text-headline-md text-light-on-surface">
Send an inquiry
</h2>
<p className="font-body text-body-sm text-light-on-surface-variant">
Share your role details, architecture challenge, or target timeline.
</p>
</div>
<div className="flex flex-col gap-gutter-xs">
<span className="font-label text-label-md text-light-on-surface">
Inquiry type
</span>
<div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Select inquiry type">
<button type="button" className={chip(selected === "Full-time role")} aria-pressed={selected === "Full-time role"} onClick={() => setSelected("Full-time role")}>
<span className="font-label text-label-md">
Full-time role
</span>
</button>
<button type="button" className={chip(selected === "Freelance project")} aria-pressed={selected === "Freelance project"} onClick={() => setSelected("Freelance project")}>
<span className="font-label text-label-md">
Freelance project
</span>
</button>
<button type="button" className={chip(selected === "Technical advisory")} aria-pressed={selected === "Technical advisory"} onClick={() => setSelected("Technical advisory")}>
<span className="font-label text-label-md">
Technical advisory
</span>
</button>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
<label className="flex flex-col gap-gutter-xs">
<span className="font-label text-label-md text-light-on-surface">
Full name
</span>
<input name="name" type="text" required placeholder="Elena Vance" className="w-full px-gutter-md py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/60 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
</label>
<label className="flex flex-col gap-gutter-xs">
<span className="font-label text-label-md text-light-on-surface">
Work email
</span>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-body-lg pointer-events-none" aria-hidden="true">
mail
</span>
<input name="email" type="email" required placeholder="elena@company.io" inputMode="email" className="w-full pl-10 pr-gutter-md py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/60 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
</div>
</label>
</div>
<label className="flex flex-col gap-gutter-xs">
<span className="font-label text-label-md text-light-on-surface">
Company or team
</span>
<input name="company" type="text" placeholder="Company name" className="w-full px-gutter-md py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/60 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
</label>
<label className="flex flex-col gap-gutter-xs">
<span className="font-label text-label-md text-light-on-surface">
Project or role overview
</span>
<textarea name="message" rows={4} required placeholder="Briefly describe the system, team size, and target timeline..." className="w-full px-gutter-md py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/60 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary">

</textarea>
</label>
<div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
<button type="submit" disabled={sending} className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
<span className="font-label text-label-lg">
{sending ? "Sending…" : "Send inquiry"}
</span>
<span className="material-symbols-outlined text-body-lg" aria-hidden="true">
send
</span>
</button>
<span className="font-body text-body-sm text-light-on-surface-variant">
No automated sequences—direct reply only.
</span>
</div>
<input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
{error && <p role="alert" className="font-body text-body-sm text-light-error">{error}</p>}
<div role="status" id="form-success" className="p-gutter-md rounded bg-light-surface-container-low border border-light-primary text-light-on-surface flex items-center gap-gutter-sm" hidden={!sent}>
<span className="material-symbols-outlined text-light-primary" aria-hidden="true">
check_circle
</span>
<span className="font-body text-body-sm">
Inquiry sent. Expect a direct reply from jeremiahiasngu@gmail.com by email.
</span>
</div>
</form>
</section>
</div>
</main>
  );
}
