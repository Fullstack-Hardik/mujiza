import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";

export default function NotFound() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="flex min-h-[70vh] items-center bg-[var(--background)] px-4 pt-28 pb-16 text-[var(--foreground)]">
        <section className="mx-auto max-w-2xl border border-[var(--border)]/20 bg-[var(--card)] p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            Error 404 — Page Not Found
          </p>
          <h1
            className="mt-4 text-3xl font-medium sm:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            This engineering page is unavailable.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
            The requested URL may have moved or is not part of Mu&apos;jiza Engineering Designs&apos;
            current site structure. Explore our core services or return home below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-[var(--border)]/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
            >
              <span>Engineering Services</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[var(--border)]/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
