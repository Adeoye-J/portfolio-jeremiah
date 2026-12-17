export type Note = {
  slug: string; title: string; meta: string; intro: string;
  sections: { heading: string; body: string; code?: string }[];
};

// Demo content: replace with your own writing.
export const notes: Note[] = [
  {
    slug: "postgres-partitioning", title: "Zero-downtime PostgreSQL partitioning at 40TB", meta: "Databases · March 2025 · 11 min read",
    intro: "Moving an append-heavy ledger table into monthly range partitions while writes keep flowing.",
    sections: [
      { heading: "The constraint", body: "PostgreSQL cannot convert an existing table into a partitioned one in place. We created a partitioned shadow table and kept it in step with the original until cutover.", code: "CREATE TABLE events_v2 (LIKE events INCLUDING DEFAULTS)\n  PARTITION BY RANGE (created_at);\n\nCREATE TABLE events_2025_03 PARTITION OF events_v2\n  FOR VALUES FROM ('2025-03-01') TO ('2025-04-01');" },
      { heading: "Dual writes and backfill", body: "A trigger mirrored live changes into the new table. A backfill worker copied history in small batches and paused whenever replication lag crossed its threshold." },
      { heading: "Cutover", body: "After row counts and checksums matched, both renames ran in one transaction. A short lock timeout means a busy table aborts the attempt instead of queueing writes.", code: "BEGIN;\nSET LOCAL lock_timeout = '500ms';\nALTER TABLE events RENAME TO events_old;\nALTER TABLE events_v2 RENAME TO events;\nCOMMIT;" },
    ],
  },
  {
    slug: "trace-rendering", title: "Rendering 50,000 trace spans at 60fps in React", meta: "Frontend · January 2025 · 8 min read",
    intro: "Canvas for drawing, a Web Worker for decoding, and the DOM only where people interact.",
    sections: [
      { heading: "Why the DOM fell over", body: "Mounting an element per span made layout and reconciliation the bottleneck. Drawing the timeline on one canvas removed both." },
      { heading: "Draw only what is visible", body: "Each frame culls spans outside the viewport before painting.", code: "for (const s of spans) {\n  if (s.end < view.start || s.start > view.end) continue;\n  ctx.fillRect(x(s.start), s.depth * ROW, Math.max(1, x(s.end) - x(s.start)), ROW - 1);\n}" },
      { heading: "Keeping it accessible", body: "A canvas has no focusable children, so a small DOM overlay tracks the selected span and its neighbours for keyboard and screen-reader users." },
    ],
  },
  {
    slug: "firecracker-boot", title: "Booting ephemeral Firecracker microVMs in 1.2 seconds", meta: "Systems · October 2024 · 9 min read",
    intro: "Pre-warmed snapshots and layered root disks for short-lived CI machines.",
    sections: [
      { heading: "Snapshot, then restore", body: "Booting a kernel for every job is wasted work. We booted once, snapshotted the idle guest and restored from that image for each job." },
      { heading: "Layered disks", body: "A read-only base image is shared between VMs, with a writable overlay per job that is discarded afterwards.", code: "mount -t overlay overlay \\\n  -o lowerdir=/base,upperdir=/job/up,workdir=/job/work /merged" },
      { heading: "What to watch", body: "Restored clones share memory state, so reseed randomness and reset clocks and network identity before running user code." },
    ],
  },
  {
    slug: "idempotent-metering", title: "Idempotent usage metering with PostgreSQL advisory locks", meta: "Databases · November 2023 · 7 min read",
    intro: "Making network retries safe so one usage event is billed once.",
    sections: [
      { heading: "The retry problem", body: "A client that times out cannot know whether its event was recorded, so it sends it again. The server must treat both requests as one." },
      { heading: "Serialize per key", body: "A transaction-scoped advisory lock orders concurrent retries. A unique constraint remains the final guarantee.", code: "BEGIN;\nSELECT pg_advisory_xact_lock(hashtextextended($1, 0));\nINSERT INTO usage_events (idempotency_key, account_id, units)\nVALUES ($1, $2, $3)\nON CONFLICT (idempotency_key) DO NOTHING;\nCOMMIT;" },
    ],
  },
];
