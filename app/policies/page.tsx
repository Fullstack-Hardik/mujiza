import type { Metadata } from "next";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { MUJIZA_BRAND } from "@/lib/mujiza-data";

export const metadata: Metadata = {
  title: "Policies & Engineering Governance",
  description:
    "Privacy Policy, Engineering Quality Assurance, Revision Control, and Client NDA Confidentiality standards for Mu'jiza Engineering Designs.",
  alternates: { canonical: "/policies" },
};

const POLICY_SECTIONS = [
  {
    code: "01",
    title: "Privacy & Enquiry Data Handling",
    body: `Information submitted through ${MUJIZA_BRAND.contact.website}—including contact details, project location, and technical requirements—is used solely to respond to engineering consultation and quotation requests. We do not sell, rent, or distribute client enquiry data to third-party marketers.`,
  },
  {
    code: "02",
    title: "Drawing Confidentiality & NDA Protection",
    body: "All client architectural drawings, CAD/BIM models, structural calculations, BOMs, and manufacturing specifications shared with our UAE front-end or India engineering back-end teams are treated as confidential intellectual property under strict revision and access control.",
  },
  {
    code: "03",
    title: "Engineering Quality & Revision Control",
    body: "Every deliverable follows our 5-phase engineering workflow—Understanding Requirements, Planning & Concept Development, Detailed Design, Review & Modification, and Final Delivery—supported by Design Brief Reports (DBR) and formal revision logs.",
  },
  {
    code: "04",
    title: "Representative Visuals & Scope Clarification",
    body: "Sector photography shown on this website illustrates engineering and manufacturing capabilities across Civil, BIM/MEP, Mechanical, and Sheet Metal disciplines. Specific project case studies and official authority/ISO credentials are shared directly during formal technical proposals.",
  },
];

export default function PoliciesPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        <PageHero
          eyebrow="Governance & Compliance"
          title="Policies, Confidentiality & Quality Standards"
          subtitle="Clear operational commitments governing client data privacy, CAD/BIM intellectual property, and engineering quality assurance."
          breadcrumb={[{ label: "Policies" }]}
        />

        <section className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {POLICY_SECTIONS.map((sec) => (
              <div key={sec.code} className="metallic-surface p-7 sm:p-9 space-y-3">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                  Policy {sec.code}
                </div>
                <h2
                  className="text-xl sm:text-2xl font-medium text-[var(--foreground)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {sec.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--muted)]/85 leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}

            <div className="p-6 border border-[var(--border)]/15 bg-[var(--card)] text-xs font-mono text-[var(--muted)]/80">
              For policy or NDA inquiries, contact{" "}
              <a
                href={`mailto:${MUJIZA_BRAND.contact.primaryEmail}`}
                className="text-[var(--accent)] hover:underline"
              >
                {MUJIZA_BRAND.contact.primaryEmail}
              </a>{" "}
              or call {MUJIZA_BRAND.contact.phoneDisplay}.
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
