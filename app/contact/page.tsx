import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { ContactView } from "@/components/contact-view";
import { MUJIZA_BRAND } from "@/lib/mujiza-data";

export const metadata: Metadata = {
  title: "Contact Us | Dubai, UAE & India Engineering Consultation",
  description:
    "Contact Mu'jiza Engineering Designs for Civil, Structural, BIM/MEP, Mechanical, and Manufacturing engineering consultations across UAE and India.",
  alternates: { canonical: "/contact" },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Mu'jiza Engineering Designs",
  url: "https://mujizadesigns.ae/contact",
  mainEntity: {
    "@type": "Organization",
    name: MUJIZA_BRAND.name,
    telephone: MUJIZA_BRAND.contact.phoneRaw,
    email: MUJIZA_BRAND.contact.primaryEmail,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://mujizadesigns.ae/" },
    { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://mujizadesigns.ae/contact" },
  ],
};

export default function ContactPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        {[contactPageSchema, breadcrumbSchema].map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}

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
