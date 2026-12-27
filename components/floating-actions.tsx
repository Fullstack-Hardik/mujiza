"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Download, FileDown, Phone, X } from "lucide-react";
import { MUJIZA_BRAND } from "@/lib/mujiza-data";

const BROCHURE_URL = "/brochures/mujiza-engineering-brochure.pdf";
const BROCHURE_FILENAME = "Mujiza-Engineering-Designs-Brochure.pdf";
const WHATSAPP_CHAT_URL = `${MUJIZA_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
  "Hello Mu'jiza Engineering Designs, I would like to discuss an engineering project."
)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.93 11.93 0 0 0 5.85 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.41ZM12.07 21.84h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.85 9.85 0 0 1-1.51-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.86-9.94 9.86Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function FloatingActions() {
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setSubmitted(false);
      setError("");
      setBrochureOpen(true);
    };
    window.addEventListener("mujiza:open-brochure", handleOpen);
    return () => window.removeEventListener("mujiza:open-brochure", handleOpen);
  }, []);

  useEffect(() => {
    if (!brochureOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBrochureOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [brochureOpen]);

  const triggerPdfDownload = () => {
    const link = document.createElement("a");
    link.href = BROCHURE_URL;
    link.download = BROCHURE_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedCompany = company.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedPhone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          companyName: trimmedCompany,
          email: trimmedEmail,
          countryCode: "",
          phone: trimmedPhone,
          service: "Brochure Download",
          projectLocation: "",
          requirements: "Company Profile Brochure PDF",
          message: `Brochure download request submitted by ${trimmedName}${trimmedCompany ? ` (${trimmedCompany})` : ""}.`,
          consent: true,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Please check your details and try again.");
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      triggerPdfDownload();
    } catch {
      setError("Unable to submit right now. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Bottom-Left: Brochure Download Trigger */}
      <div className="fixed bottom-5 left-5 z-40">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setError("");
            setBrochureOpen(true);
          }}
          aria-label="Download Company Brochure"
          className="group inline-flex items-center gap-2.5 px-4 py-3 rounded-full border border-[var(--accent)]/55 bg-[var(--surface-raised)]/95 backdrop-blur-md text-[var(--foreground)] shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-all duration-300"
        >
          <FileDown className="w-4 h-4 text-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap">
            Brochure
          </span>
        </button>
      </div>

      {/* Bottom-Right: Mobile Call Icon + WhatsApp Chat Logo */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
        {/* Calling Icon (Mobile View Alongside WhatsApp) */}
        <a
          href={`tel:${MUJIZA_BRAND.contact.phoneRaw}`}
          aria-label={`Call ${MUJIZA_BRAND.contact.phoneDisplay}`}
          className="md:hidden w-13 h-13 rounded-full inline-flex items-center justify-center bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_10px_28px_rgba(201,166,107,0.4)] hover:bg-[var(--accent-hover)] active:scale-95 transition-all"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* WhatsApp Chat Logo */}
        <a
          href={WHATSAPP_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Mu'jiza Engineering Designs on WhatsApp"
          className="group relative w-13 h-13 md:w-14 md:h-14 rounded-full inline-flex items-center justify-center bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] hover:scale-105 hover:shadow-[0_12px_34px_rgba(37,211,102,0.58)] active:scale-95 transition-all"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping [animation-duration:2.6s] pointer-events-none" />
          <WhatsAppIcon className="relative w-7 h-7" />
        </a>
      </div>

      {/* Brochure Download Popup Modal */}
      <AnimatePresence>
        {brochureOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="brochure-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setBrochureOpen(false)}
              className="fixed inset-0 bg-[#080808]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md border border-[var(--accent)]/40 bg-[var(--surface)] shadow-[0_24px_64px_rgba(0,0,0,0.55)] overflow-hidden"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-1">
                      Company Profile PDF
                    </p>
                    <h2
                      id="brochure-modal-title"
                      className="text-xl sm:text-2xl font-medium text-[var(--foreground)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Download Brochure
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBrochureOpen(false)}
                    aria-label="Close brochure download dialog"
                    className="w-8 h-8 inline-flex items-center justify-center border border-[var(--border)]/25 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {submitted ? (
                  <div className="py-4 space-y-5 text-center">
                    <CheckCircle2 className="w-11 h-11 text-[var(--accent)] mx-auto" />
                    <div className="space-y-1.5">
                      <h3 className="text-base font-medium text-[var(--foreground)]">
                        Thank you, {fullName.trim()}!
                      </h3>
                      <p className="text-sm text-[var(--muted)]">
                        Your brochure download has started automatically.
                      </p>
                    </div>
                    <a
                      href={BROCHURE_URL}
                      download={BROCHURE_FILENAME}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[var(--accent-hover)] transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF Again</span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      Enter your details below to receive the Mu&apos;jiza Engineering Designs capability brochure (Civil, Structural, BIM/MEP &amp; Mechanical).
                    </p>

                    <div className="space-y-1.5">
                      <label htmlFor="brochure-name" className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
                        Full Name *
                      </label>
                      <input
                        id="brochure-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--background)] border border-[var(--border)]/25 text-[var(--foreground)] placeholder:text-[var(--muted)]/45 focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="brochure-email" className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
                        Email Address *
                      </label>
                      <input
                        id="brochure-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--background)] border border-[var(--border)]/25 text-[var(--foreground)] placeholder:text-[var(--muted)]/45 focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="brochure-phone" className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="brochure-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 5X XXX XXXX"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--background)] border border-[var(--border)]/25 text-[var(--foreground)] placeholder:text-[var(--muted)]/45 focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="brochure-company" className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
                        Company (Optional)
                      </label>
                      <input
                        id="brochure-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or consultancy name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--background)] border border-[var(--border)]/25 text-[var(--foreground)] placeholder:text-[var(--muted)]/45 focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    {error && (
                      <p className="text-xs text-red-400 border border-red-400/30 bg-red-500/10 px-3 py-2">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[var(--accent-hover)] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>{submitting ? "Submitting..." : "Submit & Download Brochure"}</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
