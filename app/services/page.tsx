import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { SERVICES } from "@/lib/mujiza-data";

export const metadata: Metadata = {
  title: "Civil & Mechanical Engineering Services in UAE",
  description:
    "Explore Mu'jiza's Civil & Structural, Architectural, 3D BIM & MEP, Mechanical & Fabrication, and Quantity Estimation / BOQ engineering services in Dubai, UAE backed by India delivery.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        <PageHero
          eyebrow="Engineering Disciplines"
          title="Civil, Mechanical & BIM Engineering Services"
          subtitle="Comprehensive design, modelling, calculation, and manufacturing documentation delivered through our UAE front-end and India engineering back-end."
          breadcrumb={[{ label: "Services" }]}
        />

        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {SERVICES.map((svc, idx) => (
              <AnimatedContent key={svc.slug} delay={idx * 0.05} distance={24}>
                <SpotlightCard
                  spotlightColor="rgba(201, 166, 107, 0.14)"
                  className="bg-[var(--card)] border border-[var(--border)]/15 rounded-none p-0 overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full border-b lg:border-b-0 lg:border-r border-[var(--border)]/15">
                      <Image
                        src={svc.image}
                        alt={svc.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[var(--muted)]">
                        <span className="px-2.5 py-1 bg-[var(--background)]/85 border border-[var(--border)]/20 text-[var(--accent)]">
                          {svc.code} • {svc.discipline}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                      <div>
                        <h2
                          className="text-2xl sm:text-3xl font-medium text-[var(--foreground)] mb-3"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {svc.title}
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--muted)]/85 leading-relaxed mb-6">
                          {svc.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {svc.deliverables.map((del) => (
                            <div key={del} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--foreground)]/90">
                              <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 border-t border-[var(--border)]/12 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {svc.standards.map((std) => (
                            <span
                              key={std}
                              className="px-2.5 py-1 text-[11px] font-mono border border-[var(--border)]/20 text-[var(--muted)]"
                            >
                              {std}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/services/${svc.slug}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[var(--accent-hover)] transition-colors"
                        >
                          <span>Inspect Scope</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
