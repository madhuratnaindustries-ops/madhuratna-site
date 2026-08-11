import { NextResponse } from "next/server";
import { Resend } from "resend";
import { submitQuotationRequest, type QuotationInput } from "@/lib/firebase/quotations";
import { getSiteSettings } from "@/lib/firebase/settings";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function sendNotificationEmail(input: QuotationInput) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const settings = await getSiteSettings();
  const resend = new Resend(apiKey);

  await resend.emails.send({
    from: "Quote Request <onboarding@resend.dev>",
    to: settings.email,
    replyTo: input.email,
    subject: `New Quotation Request from ${input.name}`,
    html: `
      <h2>New quotation request</h2>
      <p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(input.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
      <p><strong>Details:</strong></p>
      <p>${escapeHtml(input.details).replace(/\n/g, "<br/>")}</p>
    `,
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    !isNonEmptyString(body.name) ||
    !isNonEmptyString(body.phone) ||
    !isNonEmptyString(body.email) ||
    !isNonEmptyString(body.details)
  ) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const input: QuotationInput = {
    name: body.name,
    phone: body.phone,
    email: body.email,
    details: body.details,
  };

  await submitQuotationRequest(input);

  try {
    await sendNotificationEmail(input);
  } catch (error) {
    // The quotation request is already saved and visible in /admin — don't
    // fail the user's submission just because the notification email didn't send.
    console.error("Failed to send quotation notification email", error);
  }

  return NextResponse.json({ ok: true });
}
