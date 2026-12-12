import { NextResponse } from "next/server";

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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });

    const name = clean(body.name, 100);
    const phone = clean(body.phone, 20);
    const email = clean(body.email, 160);
    const type = clean(body.type, 50);
    const product = clean(body.product, 100);
    const message = clean(body.message, 3000);
    const quantity = clean(body.quantity, 60);
    const city = clean(body.city, 80);

    if (name.length < 2 || !/^[+()\d\s.-]{7,20}$/.test(phone)) {
      return NextResponse.json({ error: "Please enter a valid name and phone number." }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!allowedTypes.has(type) || !allowedProducts.has(product)) {
      return NextResponse.json({ error: "Please select a valid enquiry type and product." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.ENQUIRY_TO_EMAIL;
    const from = process.env.ENQUIRY_FROM_EMAIL;
    if (!apiKey || !to || !from) {
      return NextResponse.json({ error: "The enquiry service is not configured yet. Please contact Ivno through WhatsApp once the number is available." }, { status: 503 });
    }

    const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char] ?? char);

    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: email || undefined,
        subject: `Ivno website enquiry — ${type}`,
        html: `<h2>New website enquiry</h2><p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Phone:</b> ${escapeHtml(phone)}</p><p><b>Email:</b> ${escapeHtml(email || "Not provided")}</p><p><b>Enquiry type:</b> ${escapeHtml(type)}</p><p><b>Product:</b> ${escapeHtml(product)}</p><p><b>Quantity:</b> ${escapeHtml(quantity || "Not specified")}</p><p><b>City:</b> ${escapeHtml(city || "Not specified")}</p><p><b>Message:</b><br/>${escapeHtml(message || "No message provided").replace(/\n/g, "<br/>")}</p>`,
      }),
    });
    if (!delivery.ok) return NextResponse.json({ error: "We couldn't send your enquiry right now. Please try again shortly." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  }
}
