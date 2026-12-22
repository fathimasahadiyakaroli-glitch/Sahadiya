import { NextRequest, NextResponse } from "next/server";

type ContactPayload = {
  fullName?: unknown;
  email?: unknown;
  businessName?: unknown;
  service?: unknown;
  details?: unknown;
  companyWebsite?: unknown; // Honeypot field
  startedAt?: unknown; // Timing anti-spam check
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Lightweight in-memory rate limiter per IP (resets across cold starts)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiry requests sent recently. Please wait a few minutes or connect directly via WhatsApp or email.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept bots without processing
    const honeypot = sanitizeText(body.companyWebsite, 120);
    if (honeypot.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          delivered: true,
          message: "Thank you for reaching out.",
        },
        { status: 200 }
      );
    }

    // Timing check: reject automated instant submissions under 1.5s
    if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 1500) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please take a moment to complete the form before submitting.",
        },
        { status: 400 }
      );
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const businessName = sanitizeText(body.businessName, 140);
    const service = sanitizeText(body.service, 100);
    const details = sanitizeText(body.details, 2500);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (businessName.length < 2) {
      fieldErrors.businessName = "Please enter your business or brand name.";
    }
    if (!service) {
      fieldErrors.service = "Please select the service you are interested in.";
    }
    if (details.length < 15) {
      fieldErrors.details =
        "Please share a brief overview of your project (at least 15 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "portfolio@fathimasahadiya.com";
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    if (resendApiKey && toEmail) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Portfolio Enquiry <${fromEmail}>`,
          to: [toEmail],
          reply_to: email,
          subject: `New Project Enquiry: ${service} — ${businessName}`,
          html: `
            <h2>New Portfolio Enquiry</h2>
            <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Business Name:</strong> ${escapeHtml(businessName)}</p>
            <p><strong>Required Service:</strong> ${escapeHtml(service)}</p>
            <p><strong>Project Details:</strong></p>
            <p>${escapeHtml(details).replaceAll("\n", "<br />")}</p>
          `,
        }),
      });

      if (!emailResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your message through the email provider right now. Please reach out directly via email or WhatsApp.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivered: true,
          message:
            "Thank you! Your project enquiry has been sent successfully. I will respond within 1–2 business days.",
        },
        { status: 200 }
      );
    }

    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          businessName,
          service,
          details,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "The enquiry webhook returned an error. Please use the direct email or WhatsApp option.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivered: true,
          message:
            "Thank you! Your project enquiry has been received. I will get back to you shortly.",
        },
        { status: 200 }
      );
    }

    // Honest non-fake behavior when email delivery env vars are not configured yet
    return NextResponse.json(
      {
        ok: false,
        configRequired: true,
        error:
          "Your enquiry passed validation, but automated email delivery is not configured yet on this server (set RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL in .env.local). Please use the WhatsApp or Email button beside this form to send your enquiry directly.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please check your inputs and try again.",
      },
      { status: 400 }
    );
  }
}
