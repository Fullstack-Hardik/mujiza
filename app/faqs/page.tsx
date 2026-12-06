import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { FaqsView } from "@/components/faqs-view";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Mu'jiza Engineering Designs' UAE-India operating model, Civil & Mechanical scopes, BIM/MEP deliverables, and manufacturing support.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[#080808] text-[#F8F9FA]">
        <PageHero
          eyebrow="Technical & Commercial FAQs"
          title="Frequently Asked Questions"
          subtitle="Clear answers regarding our UAE front-end coordination, India engineering & manufacturing back-end, and standard engineering deliverables."
          breadcrumb={[{ label: "FAQs" }]}
        />

        <section className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <FaqsView />

            <div className="metallic-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2
                  className="text-xl font-medium text-[#F8F9FA]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Have a project-specific technical question?
                </h2>
                <p className="text-sm text-[#C0C0C0]/80 mt-1">
                  Speak directly with our UAE front-end engineering team.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A66B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#d8b882] transition-colors shrink-0"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
