import Link from "next/link";

export const metadata = { title: "Case Study: Distributed Trace Collector — Jeremiah Bankole" };

export default function Page() {
  return (
<main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-section-lg">
<section className="flex flex-col gap-gutter-lg">
<Link href="/projects" className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline">
<span className="material-symbols-outlined text-body-md" aria-hidden="true">
arrow_back
</span>
<span>
Back to all projects
</span>
</Link>
<div className="flex flex-col gap-gutter-md max-w-prose">
<h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface text-balance">
Distributed Trace Collector
</h1>
<p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
{" Replacing a bottlenecked JVM ingestion cluster with a zero-copy Rust collector, partitioned ClickHouse storage, and a 60fps React flamegraph explorer. "}
</p>
</div>
<dl className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant">
<div className="flex flex-col gap-gutter-xs">
<dt className="font-label text-label-sm text-light-on-surface-variant">
Role
</dt>
<dd className="font-label text-label-md text-light-on-surface">
Staff Full-Stack Lead
</dd>
</div>
<div className="flex flex-col gap-gutter-xs">
<dt className="font-label text-label-sm text-light-on-surface-variant">
Organization
</dt>
<dd className="font-label text-label-md text-light-on-surface">
Northstar Observability
</dd>
</div>
<div className="flex flex-col gap-gutter-xs">
<dt className="font-label text-label-sm text-light-on-surface-variant">
Timeline
</dt>
<dd className="font-mono text-mono-sm text-light-on-surface tabular-nums">
Q1–Q2 2025 (16 wks)
</dd>
</div>
<div className="flex flex-col gap-gutter-xs">
<dt className="font-label text-label-sm text-light-on-surface-variant">
Core Stack
</dt>
<dd className="font-mono text-mono-sm text-light-on-surface">
Rust · ClickHouse · React
</dd>
</div>
</dl>
</section>
<section className="flex flex-col gap-gutter-lg">
<div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm">
<img src="https://lh3.googleusercontent.com/aida/ALJJyrAW8o3iP9n5xHhjiaakm50x1oWaBRWHfry5dgZK1f0Y4wgwX4aJcxZhA_xBtpWwLAV2qFkYtru3OPiiomFKFVgbTAarlMMt_uejFXFn07l9Y6tf68u7Si3FV8buKIVCBapbhgU-athR4_Q0Ysi7GL2xPMxCKQXX0CRaL-rxHnxzwCQUrqUnrSeEeLporra9HxEblG99f8eJfqopP5wPNs2peP9_WdeN0HHDepPQBEuHMpk5kFtaMpwVCw" alt="Distributed Trace Collector flamegraph and latency breakdown interface" className="w-full aspect-video object-cover rounded" />
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
<div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<span className="font-display text-display-md text-light-primary tabular-nums">
1.4M/s
</span>
<p className="font-body text-body-md text-light-on-surface-variant">
Sustained OTLP span ingestion per cluster without tail-latency spikes.
</p>
</div>
<div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<span className="font-display text-display-md text-light-primary tabular-nums">
18ms p95
</span>
<p className="font-body text-body-md text-light-on-surface-variant">
Trace waterfall query latency, down from 640ms on the legacy cluster.
</p>
</div>
<div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<span className="font-display text-display-md text-light-primary tabular-nums">
62%
</span>
<p className="font-body text-body-md text-light-on-surface-variant">
Reduction in monthly cloud compute and hot-tier storage spend.
</p>
</div>
</div>
</section>
<section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
<div className="lg:col-span-6 flex flex-col gap-gutter-md">
<h2 className="font-headline text-headline-lg text-light-on-surface">
The bottleneck
</h2>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
{" As customer microservices scaled past 400k spans per second, the existing JVM collector spent 38% of CPU time in garbage collection and JSON serialization. Downstream, Elasticsearch indices struggled with high-cardinality trace attributes like "}
<span className="font-mono text-mono-sm text-light-on-surface">
request_id
</span>
{" and "}
<span className="font-mono text-mono-sm text-light-on-surface">
tenant_slug
</span>
{". "}
</p>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
{" On the frontend, rendering traces with more than 8,000 nested spans froze browser tabs for several seconds because every span node mounted a full SVG subtree. "}
</p>
</div>
<div className="lg:col-span-6 flex flex-col gap-gutter-md">
<h2 className="font-headline text-headline-lg text-light-on-surface">
Key architectural trade-offs
</h2>
<div className="flex flex-col gap-gutter-md">
<div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<h3 className="font-headline text-headline-sm text-light-on-surface">
Columnar ClickHouse over inverted indices
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
{" Partitioned by 2-hour time buckets and ordered by "}
<span className="font-mono text-mono-sm text-light-on-surface">
(service_name, trace_id)
</span>
{" with Bloom filter skipping indices, yielding 7.4x compression via ZSTD. "}
</p>
</div>
<div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
<h3 className="font-headline text-headline-sm text-light-on-surface">
Canvas timeline with DOM accessibility overlay
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
{" Moved span bar rendering to an offscreen-indexed HTML5 Canvas for 60fps zoom/pan at 50k spans, while keeping keyboard navigation and screen-reader focus on the selected critical path. "}
</p>
</div>
</div>
</div>
</section>
<section className="flex flex-col gap-gutter-lg">
<div className="flex flex-col gap-gutter-xs">
<h2 className="font-headline text-headline-lg text-light-on-surface">
System architecture
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
End-to-end data flow from edge OTLP gRPC ingestion to browser flamegraph rendering.
</p>
</div>
<div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
<img src="/diagram-1.png" alt="System architecture diagram showing OTLP Edge Ingest, Rust Batcher, ClickHouse Storage, and React Flamegraph UI" className="w-full aspect-video object-cover rounded border border-light-outline-variant" />
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
<div className="flex flex-col gap-gutter-xs">
<span className="font-mono text-mono-sm text-light-secondary">
Stage 1 · Edge
</span>
<h3 className="font-headline text-headline-sm text-light-on-surface">
OTLP gRPC Ingest
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
TLS-terminated Tonic gRPC endpoints validating protobuf frames in place.
</p>
</div>
<div className="flex flex-col gap-gutter-xs">
<span className="font-mono text-mono-sm text-light-secondary">
Stage 2 · Collector
</span>
<h3 className="font-headline text-headline-sm text-light-on-surface">
Rust Ring-Buffer
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Bounded memory queues flush Arrow-encoded batches every 1,000ms.
</p>
</div>
<div className="flex flex-col gap-gutter-xs">
<span className="font-mono text-mono-sm text-light-secondary">
Stage 3 · Storage
</span>
<h3 className="font-headline text-headline-sm text-light-on-surface">
ClickHouse Shards
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Materialized views pre-aggregate p50/p95/p99 latency histograms.
</p>
</div>
<div className="flex flex-col gap-gutter-xs">
<span className="font-mono text-mono-sm text-light-secondary">
Stage 4 · Client
</span>
<h3 className="font-headline text-headline-sm text-light-on-surface">
React Flamegraph
</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">
Binary-encoded span payloads decoded in a Web Worker before draw.
</p>
</div>
</div>
</div>
</section>
<section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
<article className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
<div className="flex items-center justify-between gap-gutter-md">
<h2 className="font-headline text-headline-md text-light-on-surface">
{"Backend & Storage"}
</h2>
<span className="font-mono text-mono-sm text-light-primary">
Rust · ClickHouse
</span>
</div>
<ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
<li>
{"Zero-allocation protobuf decoding via "}
<span className="font-mono text-mono-sm text-light-on-surface">
prost
</span>
{" and arena buffers."}
</li>
<li>
{"Adaptive tail-based sampling retains 100% of error traces and >500ms outliers."}
</li>
<li>
Automated TTL tiering moves cold spans to S3 object storage after 14 days.
</li>
</ul>
</article>
<article className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
<div className="flex items-center justify-between gap-gutter-md">
<h2 className="font-headline text-headline-md text-light-on-surface">
{"Frontend & Visualization"}
</h2>
<span className="font-mono text-mono-sm text-light-primary">
React · TypeScript
</span>
</div>
<ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
<li>
Spatial R-tree indexing enables instant hover hit-testing across 50,000+ spans.
</li>
<li>
Critical-path analysis highlights blocking downstream RPCs in burnt sienna.
</li>
<li>
URL-synced filter state lets engineers share exact trace slices in Slack or GitHub.
</li>
</ul>
</article>
</section>
<section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
<div className="flex flex-col gap-gutter-xs">
<h2 className="font-headline text-headline-md text-light-on-surface">
Need similar throughput or frontend performance?
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Available for architecture reviews, consulting sprints, and staff engineering roles.
</p>
</div>
<div className="flex flex-wrap items-center gap-gutter-md shrink-0">
<Link href="/projects" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low hover:border-light-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
<span className="font-label text-label-lg">
All case studies
</span>
</Link>
<Link href="/contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
<span className="font-label text-label-lg">
Discuss a project
</span>
<span className="material-symbols-outlined text-body-lg" aria-hidden="true">
arrow_forward
</span>
</Link>
</div>
</section>
</main>
  );
}
