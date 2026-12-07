import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import { INDUSTRIES, SERVICES } from "@/lib/mujiza-data";

export const metadata: Metadata = {
  title: "Work & Capabilities",
  description:
    "Mu'jiza Engineering Designs delivery scopes across residential, commercial, industrial, manufacturing, product development, and engineering consultancies.",
  alternates: { canonical: "/work" },
};

const DELIVERY_OUTPUTS = [
  "Design Brief Reports (DBR) & Preliminary Budgetary Estimates",
  "MEP Incorporation in Architectural & Structural Planning",
  "Detailed Engineering Services Layouts & Technical Datasheets",
  "3D BIM Models, Clash Detection & Shop / As-Built Drawings",
  "Quantity Estimation, BOQ & Supporting Cost Documentation",
  "DFM / DFA, BOM & CNC / CAM Manufacturing Documentation",
];

export default function WorkPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        <PageHero
          eyebrow="Delivery Scopes & Sectors"
          title="Engineering Capabilities & Production Outputs"
          subtitle="Structured engineering deliverables across six core industries—connecting UAE site coordination with India-based 3D CAD, BIM, and manufacturing documentation."
          breadcrumb={[{ label: "Work & Capabilities" }]}
        />

        <section className="py-16 sm:py-24 border-b border-[var(--border)]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
                Sectors We Serve
              </p>
              <h2
                className="text-3xl sm:text-4xl font-medium text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Sector-Specific Engineering Scopes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {INDUSTRIES.map((sector, idx) => (
                <AnimatedContent key={sector.id} delay={idx * 0.05} distance={24}>
                  <div className="h-full bg-[var(--card)] border border-[var(--border)]/15 flex flex-col overflow-hidden hover:border-[var(--accent)]/55 transition-colors">
                    <div className="relative h-48 border-b border-[var(--border)]/15">
                      <Image
                        src={sector.image}
                        alt={sector.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover opacity-80"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--background)]/85 border border-[var(--border)]/20 text-[10px] font-mono text-[var(--accent)]">
                        {sector.code}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3
                          className="text-xl font-medium text-[var(--foreground)] mb-2"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {sector.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--muted)]/80 leading-relaxed">
                          {sector.description}
                        </p>
                      </div>
                      <ul className="space-y-2 pt-4 border-t border-[var(--border)]/12">
                        {sector.scopeHighlights.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-[var(--foreground)]/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-[var(--surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
                Standard Package Outputs
              </p>
              <h2
                className="text-3xl font-medium text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Documentation Ready for Approval &amp; Fabrication
              </h2>
              <p className="text-sm text-[var(--muted)]/85 leading-relaxed">
                Every engineering engagement is backed by revision-controlled technical deliverables
                spanning concept planning, BOQ estimation, and shop-floor manufacturing packages.
              </p>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>Discuss Your Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DELIVERY_OUTPUTS.map((out) => (
                <div key={out} className="p-5 metallic-surface flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span className="text-sm text-[var(--foreground)]/90">{out}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 border-t border-[var(--border)]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-mono text-[var(--muted)]/70">
              Note: Specific client case studies are shared privately during technical NDA consultations.
            </p>
            <div className="flex flex-wrap gap-3">
              {SERVICES.slice(0, 3).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="text-xs font-mono text-[var(--accent)] hover:underline"
                >
                  {s.shortTitle} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
