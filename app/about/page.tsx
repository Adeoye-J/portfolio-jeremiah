import Link from "next/link";

export const metadata = { title: "About — Jeremiah Bankole" };

const jobs = [
  ["April 2025 – Present", "Founder", "TechGeek", "Custom software, business websites, AI integration and workflow automation, plus technology education."],
  ["Aug 2023 – Present", "Freelance Full-Stack Developer", "Multiple clients", "Perfect Receipt, Tinka Health Services, Care Dental and Care Sync. Built 6+ applications with authentication, payments and dashboards."],
  ["Jan – Oct 2025", "Frontend Developer", "Telex.im (HNG)", "Improved performance by up to 40% with Next.js SSR. HNG finalist: top 432 of 11,285 participants."],
  ["Jul – Oct 2024", "Frontend Developer Intern", "Programmify", "Built reusable React components, integrated REST APIs and led a small team on a web app for student entrepreneurs."],
  ["Feb – Mar 2024", "Frontend Developer Intern", "Zidio Development", "Integrated APIs, fixed cross-browser issues and built reusable UI components."],
];
const stack = [
  ["Frontend", "JavaScript, TypeScript, React, Next.js, Redux, Tailwind CSS, SCSS"],
  ["Backend", "Node.js, Express, REST APIs, authentication, payments, Python"],
  ["Data", "MongoDB, MySQL, SQL, Pandas"],
  ["Tools", "Git and GitHub, Jest, Chrome DevTools, Figma"],
];
const education = [
  ["2022 – 2025", "B.Sc. Computer Science, University of the People (GPA 3.79/4.00)"],
  ["2020 – 2025", "B.Tech. Building, Federal University of Technology, Akure (GPA 4.52/5.00)"],
  ["Certifications", "Meta Front-End Development, IBM Front-End Development, Programming in Python (Meta), IT Project Management"],
];
const card = "rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-xs";
const small = "font-mono text-mono-sm text-light-secondary";
const body = "font-body text-body-md text-light-on-surface-variant";

export default function Page() {
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-section-lg">
      <section className="flex flex-col gap-gutter-lg max-w-prose">
        <h1 className="font-display text-display-md-mobile md:text-display-lg text-balance">Building practical software that people can use.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant">I’m a full-stack developer working with startups and small businesses, taking ideas from requirements through development, deployment and ongoing improvement.</p>
        <p className="font-body text-body-lg text-light-on-surface-variant">I work directly with non-technical clients to turn business needs into technical solutions. I’m based in Nigeria and work remotely.</p>
        <div className="flex flex-wrap gap-gutter-md">
          <a target="_blank" href="https://docs.google.com/document/d/1dPpkfzszfvTfBFLfLyoifZzxSp1FQlXI/edit?usp=sharing" className="px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg">View CV</a>
          <Link href="/projects" className="px-gutter-lg py-3 rounded border border-light-outline-variant font-label text-label-lg">View selected work</Link>
        </div>
      </section>
      <section className="flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-headline-lg">Experience</h2>
        {jobs.map(([when, role, org, text]) => (
          <article key={role + org} className={card}>
            <span className={small}>{when}</span>
            <h3 className="font-headline text-headline-sm">{role} · {org}</h3>
            <p className={body}>{text}</p>
            {org === "TechGeek" && (
              <a href="https://techgeek-zeta.vercel.app" target="_blank" rel="noopener noreferrer" className="self-start font-label text-label-md text-light-primary hover:underline">Visit TechGeek</a>
            )}
          </article>
        ))}
      </section>
      <section className="flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-headline-lg">Technical stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {stack.map(([title, text]) => (
            <div key={title} className={card}><h3 className="font-headline text-headline-sm">{title}</h3><p className={body}>{text}</p></div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-headline-lg">Education</h2>
        {education.map(([when, what]) => (
          <div key={what} className={card}><span className={small}>{when}</span><p className={body}>{what}</p></div>
        ))}
      </section>
    </main>
  );
}
