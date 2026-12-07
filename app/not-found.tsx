import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";

export default function NotFound() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="flex min-h-[70vh] items-center bg-[#080808] px-4 pt-24 text-[#F8F9FA]">
        <section className="mx-auto max-w-2xl border border-[#C0C0C0]/15 bg-[#111114] p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C9A66B]">Error 404</p>
          <h1 className="mt-4 text-3xl font-medium sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
            This engineering page is unavailable.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#C0C0C0]">
            The link may have changed, or the requested page is not part of the current Mu&apos;jiza website.
          </p>
          <Link href="/" className="mt-8 inline-flex bg-[#C9A66B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] hover:bg-[#d8b882]">
            Return home
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
