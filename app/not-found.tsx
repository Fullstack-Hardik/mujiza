import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";

export default function NotFound() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="flex min-h-[70vh] items-center bg-[var(--background)] px-4 pt-24 text-[var(--foreground)]">
        <section className="mx-auto max-w-2xl border border-[var(--border)]/15 bg-[var(--card)] p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Error 404</p>
          <h1 className="mt-4 text-3xl font-medium sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
            This engineering page is unavailable.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
            The link may have changed, or the requested page is not part of the current Mu&apos;jiza website.
          </p>
          <Link href="/" className="mt-8 inline-flex bg-[var(--accent)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]">
            Return home
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
