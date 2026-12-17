const TYPES = ["Full-time role", "Freelance project", "Technical advisory"];

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data || typeof data !== "object") return fail("Invalid request.", 400);

  const field = (key: string, max: number) => String(data[key] ?? "").trim().slice(0, max);
  // Hidden field that only bots fill in.
  if (field("website", 100)) return Response.json({ ok: true });

  const name = field("name", 100).replace(/[\r\n]+/g, " ");
  const email = field("email", 200);
  const company = field("company", 150);
  const message = field("message", 5000);
  const type = TYPES.includes(data.type) ? data.type : TYPES[0];

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Please add your name, a valid email and a short overview.", 400);
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Contact form is missing RESEND_API_KEY, CONTACT_TO or CONTACT_FROM.");
    return fail("The form isn’t set up yet. Please email me directly.", 503);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      reply_to: email,
      subject: `${type}: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\nType: ${type}\n\n${message}`,
    }),
  }).catch(() => null);

  if (!res?.ok) {
    console.error("Resend request failed", res?.status);
    return fail("Your message didn’t send. Please try again or email me directly.", 502);
  }
  return Response.json({ ok: true });
}
