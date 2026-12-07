import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Mu'jiza Engineering Designs for Civil, Structural, BIM/MEP, Mechanical, and Manufacturing engineering consultations across UAE and India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        <PageHero
          eyebrow="UAE Front-End • India Engineering Back-End"
          title="Start Your Engineering Consultation"
          subtitle="Reach our UAE front-end team via phone, WhatsApp, email, or the technical enquiry form below."
          breadcrumb={[{ label: "Contact Us" }]}
        />

        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Suspense
              fallback={
                <div className="p-10 border border-[var(--border)]/15 text-xs font-mono text-[var(--muted)]">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactView />
            </Suspense>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
