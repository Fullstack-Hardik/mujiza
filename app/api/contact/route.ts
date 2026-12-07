import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  companyName?: string;
  email?: string;
  countryCode?: string;
  phone?: string;
  service?: string;
  projectLocation?: string;
  requirements?: string;
  message?: string;
  consent?: boolean;
  website?: string; // honeypot
}

const RESEND_ENDPOINT = "https://api.resend.com/emails";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function sanitize(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequests.get(ip);
  if (!entry || entry.resetAt < now) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function buildEnquiryText(enquiry: Record<string, string>): string {
  return Object.entries(enquiry)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many enquiry requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as ContactPayload;

    // Honeypot check: silently accept bots without processing
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: `MJZ-${Date.now().toString(36).toUpperCase()}`,
        message: "Enquiry received.",
      });
    }

    const fullName = sanitize(body.fullName, 120);
    const companyName = sanitize(body.companyName, 150);
    const email = sanitize(body.email, 160).toLowerCase();
    const countryCode = sanitize(body.countryCode || "+971", 10);
    const phone = sanitize(body.phone, 30);
    const service = sanitize(body.service, 120);
    const projectLocation = sanitize(body.projectLocation, 120);
    const requirements = sanitize(body.requirements, 300);
    const message = sanitize(body.message, 2500);
    const consent = Boolean(body.consent);

    if (fullName.length < 2) {
      return NextResponse.json({ error: "Please provide your full name." }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }
    if (phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json({ error: "Please provide a valid phone number." }, { status: 400 });
    }
    if (!service) {
      return NextResponse.json({ error: "Please select a required service." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please share brief project details (at least 10 characters)." },
        { status: 400 }
      );
    }
    if (!consent) {
      return NextResponse.json(
        { error: "Please accept the privacy & confidentiality terms to submit." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const enquiryRecipient = process.env.CONTACT_RECIPIENT_EMAIL;
    const enquirySender = process.env.CONTACT_FROM_EMAIL;
    if (!resendApiKey || !enquiryRecipient || !enquirySender) {
      return NextResponse.json(
        {
          error:
            "Online enquiry delivery is not configured yet. Please email info@mujizadesigns.ae, call +971 56 454 9460, or use WhatsApp.",
        },
        { status: 503 }
      );
    }

    const referenceId = `MJZ-${Date.now().toString(36).toUpperCase()}`;
    const emailResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: enquirySender,
        to: [enquiryRecipient],
        reply_to: email,
        subject: `[${referenceId}] ${service} enquiry from ${fullName}`,
        text: buildEnquiryText({
          "Reference ID": referenceId,
          Name: fullName,
          Company: companyName,
          Email: email,
          Phone: `${countryCode} ${phone}`,
          Service: service,
          "Project location": projectLocation,
          "Deliverables / stage": requirements,
          "Project brief": message,
        }),
      }),
    });

    if (!emailResponse.ok) {
      console.error("[MUJIZA_CONTACT_DELIVERY_FAILED]", {
        referenceId,
        status: emailResponse.status,
      });
      return NextResponse.json(
        { error: "We could not deliver your enquiry. Please email info@mujizadesigns.ae directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      message:
        "Thank you. Your engineering enquiry has been delivered to our team. We will respond via email or phone.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please contact info@mujizadesigns.ae directly." },
      { status: 400 }
    );
  }
}
