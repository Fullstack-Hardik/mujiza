import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Factory, MapPin } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import { MUJIZA_BRAND, UAE_INDIA_MODEL, WHY_CHOOSE_MUJIZA } from "@/lib/mujiza-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Mu'jiza Engineering Designs: Dubai-based client-facing engineering coordination backed by India design, detailing, and manufacturing excellence.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[#080808] text-[#F8F9FA]">
        <PageHero
          eyebrow={`${MUJIZA_BRAND.arabicName} • ${MUJIZA_BRAND.contact.locationsLabel}`}
          title="One Vision. Two Locations. Endless Possibilities."
          subtitle={`${MUJIZA_BRAND.operatingSubline} ${MUJIZA_BRAND.manufacturingNote}`}
          breadcrumb={[{ label: "About Us" }]}
        />

        <section className="py-16 sm:py-24 border-b border-[#C0C0C0]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatedContent distance={24}>
              <div className="h-full metallic-surface p-8 sm:p-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-xs font-mono uppercase tracking-[0.18em] bg-[#C9A66B]/15 text-[#C9A66B] border border-[#C9A66B]/30">
                    {UAE_INDIA_MODEL.uae.badge}
                  </span>
                  <MapPin className="w-5 h-5 text-[#C9A66B]" />
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-medium text-[#F8F9FA]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {UAE_INDIA_MODEL.uae.title}
                </h2>
                <p className="text-sm text-[#C0C0C0]/85 leading-relaxed">
                  {UAE_INDIA_MODEL.uae.summary}
                </p>
                <ul className="space-y-3 pt-4 border-t border-[#C0C0C0]/12">
                  {UAE_INDIA_MODEL.uae.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-3 text-sm text-[#F8F9FA]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A66B] shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContent>

            <AnimatedContent distance={24} delay={0.1}>
              <div className="h-full metallic-surface p-8 sm:p-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-xs font-mono uppercase tracking-[0.18em] bg-[#C0C0C0]/10 text-[#C0C0C0] border border-[#C0C0C0]/25">
                    {UAE_INDIA_MODEL.india.badge}
                  </span>
                  <Factory className="w-5 h-5 text-[#C0C0C0]" />
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-medium text-[#F8F9FA]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {UAE_INDIA_MODEL.india.title}
                </h2>
                <p className="text-sm text-[#C0C0C0]/85 leading-relaxed">
                  {UAE_INDIA_MODEL.india.summary}
                </p>
                <ul className="space-y-3 pt-4 border-t border-[#C0C0C0]/12">
                  {UAE_INDIA_MODEL.india.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-3 text-sm text-[#F8F9FA]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContent>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-[#0C0C0E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C9A66B] mb-2">
                  Engineering Pillars
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-medium text-[#F8F9FA]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {MUJIZA_BRAND.pillars.join(" • ")}
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A66B] text-[#080808] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d8b882] transition-colors"
              >
                <span>Connect With Our Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CHOOSE_MUJIZA.map((item) => (
                <div key={item.title} className="p-6 bg-[#111114] border border-[#C0C0C0]/15 space-y-2">
                  <h3
                    className="text-lg font-medium text-[#F8F9FA]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#C0C0C0]/80 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
