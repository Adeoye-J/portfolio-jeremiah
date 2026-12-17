export type Project = {
  slug: string; title: string; live: string; summary: string; stack: string; intro: string; problem: string;
  facts: string[][]; features: string[][]; parts: string[][]; decisions: string[][];
  plans: string[][] | null; shots: string[][];
};

export const projects: Project[] = [{
  slug: "perfect-receipt", title: "PerfectReceipt", live: "https://perfect-receipt-frontend.vercel.app",
  summary: "Invoicing and receipt SaaS with PDF templates, email delivery, Paystack subscriptions and an admin console.",
  stack: "React · Node.js · Express · MongoDB · Paystack",
  intro: "A web app that lets freelancers and small businesses create, send and keep track of invoices and receipts.",
  problem: "Small businesses often write invoices and receipts by hand or in general document tools. That is slow, looks inconsistent and makes it hard to see what is still unpaid. PerfectReceipt puts creation, delivery and tracking in one dashboard.",
  facts: [["Role", "Full-stack developer"], ["Type", "Invoicing SaaS"], ["Frontend", "React 19 · Vite · Tailwind CSS 4"], ["Backend", "Node.js · Express 5 · MongoDB"]],
  features: [
  ["Invoices and receipts", "Line items with tax, due dates and business and client details. Receipts are generated from an invoice."],
  ["PDF templates", "Six EJS designs each for invoices and receipts, rendered to PDF with Puppeteer."],
  ["Email and reminders", "Documents and payment reminders are sent by email through Brevo."],
  ["Accounts and security", "Email verification, password reset, Google sign-in and optional TOTP two-factor authentication."],
  ["Subscriptions", "Paystack checkout with server-side verification, billing history and cancellation."],
  ["Admin console", "A separate React app for users, suspensions, subscriptions, revenue analytics and activity logs."],
],
  parts: [
  ["Client app", "React single-page app for businesses."],
  ["Admin app", "Separate React app with its own login."],
  ["REST API", "Express service with JWT-protected routes."],
  ["Services", "MongoDB, Cloudinary, Paystack and Brevo."],
],
  plans: [["Free", "₦0", "5", "Classic, Minimal", "Yes"], ["Professional", "₦1,500", "50", "4 styles", "No"], ["Business", "₦5,000", "200", "All 6 styles", "No"]],
  decisions: [
  ["HTML templates for PDFs", "Each design is ordinary HTML and CSS, so a new style is a new template. The cost is running a headless browser on the server."],
  ["Plan limits on the server", "Email quotas and template access are defined on the subscription model, so the interface is not the only gate."],
  ["Separate admin app", "Admin screens and authentication stay out of the customer bundle, with a second app to deploy."],
  ["Rate-limited authentication", "Auth endpoints are rate limited to slow repeated login attempts."],
],
  shots: [["how-it-works", "How it works: enter details, choose a design, send"], ["pricing", "Pricing plans"]],
}, {
  slug: "projease", title: "Projease", live: "https://projease.vercel.app",
  summary: "Team project management with a task list, Kanban board, calendar, analytics and email reminders.",
  stack: "React · Express · Prisma · Postgres · Clerk · Inngest",
  intro: "A workspace where teams plan projects, assign tasks with due dates and see what is on track.",
  problem: "Work slips when a team cannot quickly answer who is doing a task, when it is due and how far along the project is. Projease keeps those answers on every project.",
  facts: [["Role", "Full-stack developer"], ["Type", "Project management SaaS"], ["Frontend", "React 19 · Redux Toolkit · Tailwind CSS 4"], ["Backend", "Express 5 · Prisma 7 · Neon Postgres"]],
  features: [
    ["Workspaces and roles", "People can belong to several workspaces. Admins, project leads and members have different permissions."],
    ["Four views of a project", "A filterable task list, a drag-and-drop board, a calendar and analytics, all from the same tasks."],
    ["Email reminders", "Assignees are emailed when a task is assigned and again on the due date if it is unfinished."],
    ["Collaboration", "Task comments, private file attachments, an activity log and in-app notifications."],
    ["Search", "Ctrl/Cmd + K searches projects, tasks and people."],
    ["Billing, ready to enable", "Free and Pro plan limits with Flutterwave checkout, switched off by default."],
  ],
  parts: [["Client", "React single-page app built with Vite."], ["API", "Express service with Clerk authentication."], ["Data", "Postgres on Neon through Prisma."], ["Background jobs", "Inngest handles Clerk sync and reminder emails."]],
  decisions: [
    ["Managed authentication", "Clerk handles sign-in and organizations. Its events are synced into the database, which adds a sync path to maintain."],
    ["Scheduled background jobs", "Reminders sleep in Inngest until the due date, so no cron process has to poll the database."],
    ["Private attachments", "Files upload straight to Cloudinary and are downloaded through five-minute signed links."],
    ["One place for plan limits", "Prices and limits live in a single config file, and billing stays off until explicitly enabled."],
  ],
  plans: null,
  shots: [["features", "Features inside each workspace"], ["roles", "What each role can do"]],
}];
