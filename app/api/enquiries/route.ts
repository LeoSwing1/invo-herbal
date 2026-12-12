import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const allowedTypes = new Set([
  "Individual enquiry", "Wholesale enquiry", "Distribution enquiry",
  "Quote request", "Bulk order quote",
]);

const allowedProducts = new Set([
  "Not sure yet", "Amla Powder", "Reetha Powder", "Shikakai Powder", "Brahmi Powder",
  "Bhringraj Powder", "Ubtan", "Multani Mitti", "5-in-1 Herbal Blend", "Herbal Hair Care",
  "Herbal Face Pack", "Indigo Powder",
]);

function clean(value: unknown, max = 3000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot: silently accept and discard.
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });

    const name = clean(body.name, 100);
    const phone = clean(body.phone, 20);
    const email = clean(body.email, 160);
    const type = clean(body.type, 50);
    const product = clean(body.product, 100);
    const quantity = clean(body.quantity, 60);
    const city = clean(body.city, 80);
    const message = clean(body.message, 3000);

    if (name.length < 2 || !/^[+()\d\s.-]{7,20}$/.test(phone)) {
      return NextResponse.json({ error: "Please enter a valid name and phone number." }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!allowedTypes.has(type) || !allowedProducts.has(product)) {
      return NextResponse.json({ error: "Please select a valid enquiry type and product." }, { status: 400 });
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 465);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASSWORD;
    const to = process.env.ENQUIRY_TO_EMAIL || user;

    if (!host || !user || !pass || !to) {
      return NextResponse.json(
        { error: "The enquiry service is not configured yet. Please contact us on WhatsApp or by phone." },
        { status: 503 },
      );
    }

    const transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // 465 = implicit TLS, 587 = STARTTLS
      auth: { user, pass },
    });

    const rows: [string, string][] = [
      ["Name", name],
      ["Phone", phone],
      ["Email", email || "Not provided"],
      ["Enquiry type", type],
      ["Product", product],
      ["Quantity", quantity || "Not specified"],
      ["City", city || "Not specified"],
    ];

    await transport.sendMail({
      from: `"Ivno Website" <${user}>`,
      to,
      replyTo: email || undefined,
      subject: `Ivno website — ${type}${product !== "Not sure yet" ? ` — ${product}` : ""}`,
      text: [...rows.map(([k, v]) => `${k}: ${v}`), "", "Message:", message || "No message provided"].join("\n"),
      html: `<h2 style="font-family:Georgia,serif">New website enquiry</h2>
        <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td style="padding:4px 14px 4px 0;color:#555">${k}</td><td style="padding:4px 0"><b>${escapeHtml(v)}</b></td></tr>`).join("")}
        </table>
        <p style="font-family:Arial,sans-serif;font-size:14px"><b>Message:</b><br/>${escapeHtml(message || "No message provided").replace(/\n/g, "<br/>")}</p>`,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Enquiry delivery failed:", error);
    return NextResponse.json(
      { error: "We couldn't send your enquiry right now. Please try WhatsApp or call us." },
      { status: 502 },
    );
  }
}
