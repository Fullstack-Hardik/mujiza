"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  Factory,
  Globe2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { MUJIZA_BRAND, SERVICES } from "@/lib/mujiza-data";

const COUNTRY_CODES = [
  { code: "+971", label: "UAE (+971)" },
  { code: "+91", label: "India (+91)" },
  { code: "+966", label: "KSA (+966)" },
  { code: "+974", label: "Qatar (+974)" },
  { code: "+968", label: "Oman (+968)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+1", label: "US/CA (+1)" },
];

export function ContactView() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+971");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(preselectedService || SERVICES[0].shortTitle);
  const [projectLocation, setProjectLocation] = useState("Dubai, UAE");
  const [requirements, setRequirements] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [whatsappPending, setWhatsappPending] = useState<{
    whatsappUrl: string;
    referenceId: string;
  } | null>(null);

  const buildWhatsappUrl = () => {
    const combinedRequirements = [requirements.trim(), message.trim()]
      .filter(Boolean)
      .join(" — ");

    const text = [
      "Hello Mujiza Team,",
      "",
      "I would like to enquire about your services.",
      "",
      `Name: ${fullName.trim()}`,
      `Company: ${companyName.trim() || "Not specified"}`,
      `Email: ${email.trim()}`,
      `Phone: ${countryCode} ${phone.trim()}`,
      `Required Service: ${service}`,
      `Project Location: ${projectLocation.trim() || "Not specified"}`,
      `Project Requirements: ${combinedRequirements}`,
      "",
      "Please contact me regarding further details.",
    ].join("\n");

    return `${MUJIZA_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setErrorMsg("Please enter a valid phone number.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please outline your project requirements (at least 10 characters).");
      return;
    }
    if (!consent) {
      setErrorMsg("Please accept the privacy & confidentiality terms to proceed to WhatsApp.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          countryCode,
          phone,
          service,
          projectLocation,
          requirements,
          message,
          consent,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Please verify your details and try again.");
        return;
      }

      const whatsappUrl = buildWhatsappUrl();
      setWhatsappPending({
        whatsappUrl,
        referenceId: data.referenceId || "MJZ-WHATSAPP",
      });
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setErrorMsg("Network error. Please email mujizadesigns@gmail.com or WhatsApp +971 56 454 9460.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Column: Verified Channels & Hubs */}
      <div className="lg:col-span-5 space-y-6">
        <div className="metallic-surface p-7 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
              Direct Engineering Channels
            </p>
            <h2
              className="text-2xl font-medium text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Connect With Mu&apos;jiza
            </h2>
          </div>

          <div className="space-y-4 text-sm">
            <a
              href={`tel:${MUJIZA_BRAND.contact.phoneRaw}`}
              className="flex items-start gap-3.5 p-4 border border-[var(--border)]/15 bg-[var(--surface)] hover:border-[var(--accent)] transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]/70">
                  Phone / UAE Mobile
                </div>
                <div className="text-[var(--foreground)] font-medium mt-0.5">
                  {MUJIZA_BRAND.contact.phoneDisplay} ({MUJIZA_BRAND.contact.localPhone})
                </div>
              </div>
            </a>

            <a
              href={MUJIZA_BRAND.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 p-4 border border-[var(--border)]/15 bg-[var(--surface)] hover:border-[var(--accent)] transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]/70">
                  WhatsApp Direct
                </div>
                <div className="text-[var(--foreground)] font-medium mt-0.5">
                  Chat on {MUJIZA_BRAND.contact.phoneDisplay}
                </div>
              </div>
            </a>

            <div className="flex items-start gap-3.5 p-4 border border-[var(--border)]/15 bg-[var(--surface)]">
              <Mail className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" />
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]/70">
                  Official Email Addresses
                </div>
                <a
                  href={`mailto:${MUJIZA_BRAND.contact.primaryEmail}`}
                  className="block text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                >
                  {MUJIZA_BRAND.contact.primaryEmail}
                </a>
                <a
                  href={`mailto:${MUJIZA_BRAND.contact.secondaryEmail}`}
                  className="block text-xs text-[var(--muted)]/80 hover:text-[var(--accent)] transition-colors"
                >
                  {MUJIZA_BRAND.contact.secondaryEmail}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border)]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border border-[var(--border)]/12 bg-[var(--surface)] space-y-1.5">
              <div className="flex items-center gap-2 text-[var(--accent)] font-mono uppercase">
                <MapPin className="w-3.5 h-3.5" />
                <span>UAE Front-End</span>
              </div>
              <p className="text-[var(--muted)]/80 leading-relaxed">
                Dubai-based client meetings, site measurements, approvals &amp; site support.
              </p>
            </div>
            <div className="p-4 border border-[var(--border)]/12 bg-[var(--surface)] space-y-1.5">
              <div className="flex items-center gap-2 text-[var(--muted)] font-mono uppercase">
                <Factory className="w-3.5 h-3.5" />
                <span>India Back-End</span>
              </div>
              <p className="text-[var(--muted)]/80 leading-relaxed">
                3D CAD/BIM modelling, shop drawings, BOMs, DFM/DFA &amp; manufacturing.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs font-mono text-[var(--muted)]/75">
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-[var(--accent)]" />
              mujizaengineeringdesigns.ae
            </span>
            <div className="flex gap-4">
              <a
                href={MUJIZA_BRAND.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                LinkedIn
              </a>
              <a
                href={MUJIZA_BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Conversion-Focused Enquiry Form */}
      <div className="lg:col-span-7">
        <div className="metallic-surface p-7 sm:p-10">
          <div className="mb-8">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
              Request Technical Quotation
            </p>
            <h2
              className="text-2xl sm:text-3xl font-medium text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Project &amp; Engineering Enquiry Form
            </h2>
            <p className="mt-2 text-xs text-[var(--muted)]">
              After validation, you will be redirected to WhatsApp ({MUJIZA_BRAND.contact.phoneDisplay}) with your formatted enquiry ready to send.
            </p>
          </div>

          {whatsappPending ? (
            <div className="p-8 border border-[var(--accent)]/50 bg-[var(--surface)] space-y-5">
              <div className="flex items-center gap-3 text-[var(--accent)]">
                <CheckCircle2 className="w-6 h-6" />
                <span className="text-xs font-mono uppercase tracking-wider">
                  Ready for WhatsApp • Ref {whatsappPending.referenceId}
                </span>
              </div>
              <h3 className="text-xl font-medium text-[var(--foreground)]">
                Redirecting to WhatsApp to Complete Your Enquiry
              </h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                Your enquiry message has been formatted for{" "}
                <strong className="text-[var(--foreground)]">
                  {MUJIZA_BRAND.contact.phoneDisplay}
                </strong>
                . Please review and tap <strong>Send</strong> inside WhatsApp to deliver your message to our team.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappPending.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>Open WhatsApp Enquiry</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setWhatsappPending(null)}
                  className="px-5 py-3 border border-[var(--border)]/30 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
                >
                  Edit Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Ahmed Al Mansoori"
                    className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label htmlFor="companyName" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Organization / Consultancy"
                    className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                    Work Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.ae"
                    className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                    Phone / WhatsApp *
                  </label>
                  <div className="flex">
                    <select
                      aria-label="Country Code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="px-2.5 py-3 bg-[var(--card)] border border-r-0 border-[var(--border)]/25 text-xs text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="56 454 9460"
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="service" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                    Required Service *
                  </label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.shortTitle}>
                        {s.code} — {s.shortTitle}
                      </option>
                    ))}
                    <option value="Engineering Outsourcing">Engineering Outsourcing Support</option>
                    <option value="Sheet Metal / Manufacturing">Sheet Metal / India Manufacturing</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="projectLocation" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                    Project Location
                  </label>
                  <input
                    id="projectLocation"
                    type="text"
                    value={projectLocation}
                    onChange={(e) => setProjectLocation(e.target.value)}
                    placeholder="e.g., Dubai, Abu Dhabi, India"
                    className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="requirements" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                  Deliverables / Stage Needed
                </label>
                <input
                  id="requirements"
                  type="text"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="e.g., 3D BIM LOD 350, Shop Drawings, BOQ, DFM/CNC Package"
                  className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                  Project Brief / Message *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Outline your scope, timeline, and engineering requirements..."
                  className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)]/25 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <label className="flex items-start gap-3 text-xs text-[var(--muted)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-[#C9A66B]"
                />
                <span>
                  I agree to Mu&apos;jiza Engineering Designs processing this enquiry and redirecting me to WhatsApp ({MUJIZA_BRAND.contact.phoneDisplay}) in accordance with the{" "}
                  <Link href="/policies" className="text-[var(--accent)] underline">
                    Privacy &amp; Confidentiality Policy
                  </Link>
                  .
                </span>
              </label>

              {errorMsg && (
                <div className="p-3.5 border border-red-500/50 bg-red-950/30 text-xs text-red-500 dark:text-red-200">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-all metallic-shine"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Preparing WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <span>Continue to WhatsApp</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
