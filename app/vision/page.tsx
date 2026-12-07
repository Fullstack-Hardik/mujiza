import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, ShieldCheck } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import {
  CLIENT_BENEFITS,
  ENGINEERING_PROCESS,
  MUJIZA_BRAND,
  WHY_CHOOSE_MUJIZA,
} from "@/lib/mujiza-data";

export const metadata: Metadata = {
  title: "Vision & Engineering Methodology",
  description:
    "Mu'jiza Engineering Designs' vision: One Vision, Two Locations, Endless Possibilities. Explore our 5-step engineering process and client guarantees.",
  alternates: { canonical: "/vision" },
};

export default function VisionPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        <PageHero
          eyebrow={MUJIZA_BRAND.operatingHeadline}
          title="Our Vision & 5-Phase Engineering Methodology"
          subtitle={`${MUJIZA_BRAND.tagline} (${MUJIZA_BRAND.pillars.join(" • ")}). We bridge UAE project requirements with smart engineering and manufacturing excellence in India.`}
          breadcrumb={[{ label: "Vision" }]}
        />

        <section className="py-16 sm:py-24 border-b border-[var(--border)]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
                Engineering Process
              </p>
              <h2
                className="text-3xl sm:text-4xl font-medium text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                From Concept Brief to Final Delivery
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {ENGINEERING_PROCESS.map((step, idx) => (
                <AnimatedContent key={step.step} delay={idx * 0.07} distance={24}>
                  <div className="h-full metallic-surface p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-mono text-[var(--accent)]">{step.step}</span>
                        <Compass className="w-4 h-4 text-[var(--muted)]/50" />
                      </div>
                      <h3
                        className="text-lg font-medium text-[var(--foreground)] mb-2"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-xs text-[var(--muted)]/80 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-3 border-t border-[var(--border)]/12 text-[11px] font-mono text-[var(--accent)]">
                      {step.deliverable}
                    </div>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-[var(--surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
                Client Benefits
              </p>
              <h2
                className="text-3xl font-medium text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                How Clients Benefit
              </h2>
              <div className="space-y-3">
                {CLIENT_BENEFITS.map((b) => (
                  <div key={b.number} className="p-5 bg-[var(--card)] border border-[var(--border)]/15 flex gap-4">
                    <span className="font-mono text-xs text-[var(--accent)] mt-1">{b.number}</span>
                    <div>
                      <h3 className="text-sm font-medium text-[var(--foreground)]">{b.title}</h3>
                      <p className="text-xs text-[var(--muted)]/80 mt-1">{b.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--muted)]">
                Engineering Standards
              </p>
              <h2
                className="text-3xl font-medium text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Why Choose Mu&apos;jiza
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_MUJIZA.map((item) => (
                  <div key={item.title} className="p-5 bg-[var(--card)] border border-[var(--border)]/15 space-y-2">
                    <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                    <h3 className="text-sm font-medium text-[var(--foreground)]">{item.title}</h3>
                    <p className="text-xs text-[var(--muted)]/80 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>Schedule Technical Review</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
