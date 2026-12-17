"use client";

import { useState } from "react";
import Link from "next/link";

const chip = (active: boolean) =>
  `inline-flex items-center px-gutter-md py-1.5 rounded-full transition-colors duration-state-change ease-state-change ${
    active
      ? "bg-light-primary text-light-on-primary"
      : "bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container hover:text-light-on-surface"
  }`;

export default function TechnicalNotesView() {
  const [selected, setSelected] = useState("all");
  const count = ["databases", "frontend", "systems", "databases"].filter((c) => selected === "all" || c === selected).length;
  const countLabel = `Showing ${count} ${count === 1 ? "note" : "notes"}`;

  return (
<main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-section-sm">
<section className="flex flex-col gap-gutter-lg">
<Link href="/projects" className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline">
<span className="material-symbols-outlined text-body-md" aria-hidden="true">
arrow_back
</span>
<span>
Back to all projects
</span>
</Link>
<div className="flex flex-col gap-gutter-sm max-w-prose">
<h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
Technical notes
</h1>
<p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
{" Field notes on database migrations, high-throughput telemetry, and browser rendering performance. "}
</p>
</div>
<div className="flex flex-wrap items-center justify-between gap-gutter-md">
<div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter notes by topic">
<button type="button" data-topic="all" className={chip(selected === "all")} aria-pressed={selected === "all"} onClick={() => setSelected("all")}>
<span className="font-label text-label-md">
All notes
</span>
</button>
<button type="button" data-topic="databases" className={chip(selected === "databases")} aria-pressed={selected === "databases"} onClick={() => setSelected("databases")}>
<span className="font-label text-label-md">
Databases
</span>
</button>
<button type="button" data-topic="frontend" className={chip(selected === "frontend")} aria-pressed={selected === "frontend"} onClick={() => setSelected("frontend")}>
<span className="font-label text-label-md">
Frontend
</span>
</button>
<button type="button" data-topic="systems" className={chip(selected === "systems")} aria-pressed={selected === "systems"} onClick={() => setSelected("systems")}>
<span className="font-label text-label-md">
Systems
</span>
</button>
</div>
<span id="notes-count" className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
{countLabel}
</span>
</div>
</section>
<article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
<header className="flex flex-col gap-gutter-sm border-b border-light-outline-variant pb-gutter-lg">
<div className="flex flex-wrap items-center justify-between gap-gutter-md">
<span className="font-mono text-mono-sm text-light-secondary tabular-nums">
Databases · March 2025 · 11 min read
</span>
<span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-container text-light-on-surface-variant">
<span className="font-mono text-mono-sm">
PostgreSQL 16
</span>
</span>
</div>
<h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
<Link href="/notes/postgres-partitioning" className="hover:underline">Zero-downtime PostgreSQL partitioning at 40TB</Link>
</h2>
<p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
{" How we migrated a 40TB append-heavy ledger table into monthly range partitions without taking a single maintenance window or dropping write throughput. "}
</p>
</header>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
<div className="lg:col-span-7 flex flex-col gap-gutter-md max-w-prose">
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
{" In PostgreSQL, you cannot convert an existing unpartitioned table into a declarative partitioned table in place. When autovacuum began lagging behind 12,000 inserts per second, we needed monthly partitions without locking the primary table. "}
</p>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
{" We created a shadow partitioned table "}
<span className="font-mono text-mono-sm text-light-on-surface">
events_v2
</span>
{", attached an "}
<span className="font-mono text-mono-sm text-light-on-surface">
AFTER INSERT OR UPDATE
</span>
{" trigger to mirror live writes, and ran a rate-limited backfill worker watching replication lag. Once row counts and checksums matched, we swapped the table names inside a single transaction with a 500ms "}
<span className="font-mono text-mono-sm text-light-on-surface">
lock_timeout
</span>
{". "}
</p>
</div>
<div className="lg:col-span-5 bg-light-surface-container border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm">
<div className="flex items-center justify-between">
<span className="font-mono text-mono-sm text-light-primary">
cutover_swap.sql
</span>
<span className="font-mono text-mono-sm text-light-on-surface-variant">
PostgreSQL
</span>
</div>
<pre className="font-mono text-mono-sm text-light-on-surface overflow-x-auto leading-relaxed">
<code>
{"BEGIN;\nSET LOCAL lock_timeout = '500ms';\nALTER TABLE events RENAME TO events_old;\nALTER TABLE events_v2 RENAME TO events;\nCOMMIT;"}
</code>
</pre>
</div>
</div>
</article>
<section className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
<div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-sm border-b border-light-outline-variant">
<h2 className="font-headline text-headline-md text-light-on-surface">
All published notes
</h2>
<span className="font-mono text-mono-sm text-light-on-surface-variant">
2023 – 2025
</span>
</div>
<div className="divide-y divide-light-outline-variant" id="notes-list">
<article className="note-item py-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md" data-topic="databases" hidden={selected !== "all" && selected !== "databases"}>
<div className="flex flex-col gap-gutter-xs max-w-prose">
<div className="flex items-center gap-gutter-sm">
<span className="font-mono text-mono-sm text-light-secondary">
Databases
</span>
<span className="text-light-outline-variant" aria-hidden="true">
·
</span>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
Mar 2025
</span>
</div>
<h3 className="font-headline text-headline-sm text-light-on-surface">
<Link href="/notes/postgres-partitioning" className="hover:underline">Zero-downtime PostgreSQL partitioning at 40TB</Link>
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Dual-write triggers, throttled backfill workers, and 500ms lock-timeout cutover verification.
</p>
</div>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
11 min read
</span>
</article>
<article className="note-item py-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md" data-topic="frontend" hidden={selected !== "all" && selected !== "frontend"}>
<div className="flex flex-col gap-gutter-xs max-w-prose">
<div className="flex items-center gap-gutter-sm">
<span className="font-mono text-mono-sm text-light-secondary">
Frontend
</span>
<span className="text-light-outline-variant" aria-hidden="true">
·
</span>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
Jan 2025
</span>
</div>
<h3 className="font-headline text-headline-sm text-light-on-surface">
<Link href="/notes/trace-rendering" className="hover:underline">Rendering 50,000 trace spans at 60fps in React</Link>
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Canvas-backed timeline tracks, Web Worker binary decoding, and accessible DOM focus overlays.
</p>
</div>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
8 min read
</span>
</article>
<article className="note-item py-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md" data-topic="systems" hidden={selected !== "all" && selected !== "systems"}>
<div className="flex flex-col gap-gutter-xs max-w-prose">
<div className="flex items-center gap-gutter-sm">
<span className="font-mono text-mono-sm text-light-secondary">
Systems
</span>
<span className="text-light-outline-variant" aria-hidden="true">
·
</span>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
Oct 2024
</span>
</div>
<h3 className="font-headline text-headline-sm text-light-on-surface">
<Link href="/notes/firecracker-boot" className="hover:underline">Booting ephemeral Firecracker microVMs in 1.2 seconds</Link>
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Pre-warmed snapshot pools, overlayfs root disks, and deterministic CI layer caching in Go.
</p>
</div>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
9 min read
</span>
</article>
<article className="note-item py-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md" data-topic="databases" hidden={selected !== "all" && selected !== "databases"}>
<div className="flex flex-col gap-gutter-xs max-w-prose">
<div className="flex items-center gap-gutter-sm">
<span className="font-mono text-mono-sm text-light-secondary">
Databases
</span>
<span className="text-light-outline-variant" aria-hidden="true">
·
</span>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
Nov 2023
</span>
</div>
<h3 className="font-headline text-headline-sm text-light-on-surface">
<Link href="/notes/idempotent-metering" className="hover:underline">Idempotent usage metering with PostgreSQL advisory locks</Link>
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Preventing duplicate invoice line items across 90M monthly API events during network retries.
</p>
</div>
<span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
7 min read
</span>
</article>
</div>
</section>
</main>
  );
}
