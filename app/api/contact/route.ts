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

    const referenceId = `MJZ-${Date.now().toString(36).toUpperCase()}`;

    // Structured server log for verified intake (ready to connect SMTP / CRM webhook via env vars)
    console.info("[MUJIZA_CONTACT_ENQUIRY]", {
      referenceId,
      fullName,
      companyName,
      email,
      phone: `${countryCode} ${phone}`,
      service,
      projectLocation,
      requirements,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      message:
        "Thank you. Your engineering enquiry has been validated and logged. Our UAE front-end team will respond via email or phone.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please contact info@mujizadesigns.ae directly." },
      { status: 400 }
    );
  }
}
