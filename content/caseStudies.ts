export type CaseStudy = {
  slug: string; title: string; intro: string;
  facts: [string, string][]; metrics: [string, string][];
  problem: string; tradeoffs: [string, string][]; stages: [string, string][];
};

// Demo content: roles, timelines and details are placeholders.
export const caseStudies: CaseStudy[] = [
  {
    slug: "kestrel-ci-runner", title: "Kestrel CI Runner",
    intro: "An isolated Firecracker microVM runner with content-addressed caching and a live build inspector.",
    facts: [["Role", "Senior Full-Stack Engineer"], ["Organization", "Kestrel Labs"], ["Timeline", "2024"], ["Core stack", "Go · Firecracker · TypeScript"]],
    metrics: [["58%", "Faster CI builds."], ["1.2s", "MicroVM boot time."], ["40+", "Product engineers using the pipeline."]],
    problem: "Shared runners leaked state between jobs and rebuilt the same dependencies repeatedly, making builds slow and failures hard to reproduce.",
    tradeoffs: [["MicroVMs over containers", "Stronger isolation between jobs, at the cost of managing kernels and snapshots."], ["Content-addressed cache", "Layers are reused safely across branches, but storage needs regular garbage collection."]],
    stages: [["Queue", "A scheduler assigns each job to a host with capacity."], ["Restore", "A microVM starts from a pre-warmed snapshot."], ["Build", "Cached layers mount and the job runs."], ["Inspect", "Logs stream to the browser over WebSocket."]],
  },
  {
    slug: "verve-billing-ledger", title: "Verve Billing Ledger",
    intro: "Idempotent double-entry usage metering with a self-serve pricing, quota and invoice portal.",
    facts: [["Role", "Full-Stack Lead"], ["Organization", "Verve Cloud"], ["Timeline", "2023"], ["Core stack", "Node.js · PostgreSQL · Next.js"]],
    metrics: [["90M", "Usage events per month."], ["99.98%", "Availability SLA."], ["0", "Reconciliation drift."]],
    problem: "Retried API calls could create duplicate charges, and finance had no reliable way to trace an invoice line back to usage.",
    tradeoffs: [["Append-only ledger", "Corrections are new entries, which keeps history auditable but makes balance queries need rollups."], ["Idempotency in the database", "One source of truth for deduplication, with extra write contention on hot accounts."]],
    stages: [["Ingest", "The API accepts events with an idempotency key."], ["Record", "Balanced debit and credit entries commit together."], ["Aggregate", "Workers roll usage up by billing period."], ["Invoice", "The portal shows quotas and itemized invoices."]],
  },
  {
    slug: "pgdiff-schema-guard", title: "pgdiff Schema Guard",
    intro: "A CLI linter and GitHub Action that catches lock-heavy PostgreSQL migrations before deploy.",
    facts: [["Role", "Creator and maintainer"], ["License", "MIT"], ["Timeline", "2024"], ["Core stack", "Rust · PostgreSQL · GitHub Actions"]],
    metrics: [["3.2k", "GitHub stars."], ["v2.4.0", "Current release."], ["AST", "Migrations are parsed, not pattern-matched."]],
    problem: "Harmless-looking schema changes can hold exclusive locks on large tables, and reviewers often miss them.",
    tradeoffs: [["Static analysis over dry runs", "Fast and needs no database, but cannot know real table sizes."], ["Strict defaults", "Risky statements fail the check unless a team explicitly allows them."]],
    stages: [["Parse", "SQL files become syntax trees."], ["Check", "Rules flag locks and table rewrites."], ["Suggest", "Each finding proposes a safer statement."], ["Gate", "The Action passes or fails the pull request."]],
  },
];
