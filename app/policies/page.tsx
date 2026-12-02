import type { Metadata } from "next";
import PageShell from "@/components/page-shell";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Policies",
  description:
    "Privacy Policy, Terms of Use, and Engineering Confidentiality Standards for Mu'jiza Engineering Designs.",
  alternates: { canonical: "/policies" },
};

export default function PoliciesPage() {
  return (
    <PageShell
      eyebrow="Legal & Compliance"
      title="Policies & Standards"
      description="Our commitment to client confidentiality, data privacy, and professional engineering standards."
    >
      <div className="space-y-6">
        <section className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-[#1e1d1b]">
            1. Privacy Policy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
            {SITE_CONFIG.name} respects your privacy. Any project briefs,
            drawings, or contact details shared via {SITE_CONFIG.email} or{" "}
            {SITE_CONFIG.phone} are used solely to respond to your engineering
            inquiries and deliver requested services.
          </p>
        </section>

        <section className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-[#1e1d1b]">
            2. Terms of Use
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
            All engineering concepts, CAD/BIM methodologies, and visual
            materials presented on this website are the intellectual property of{" "}
            {SITE_CONFIG.name}. Project deliverables are governed by individual
            client service agreements.
          </p>
        </section>

        <section className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-[#1e1d1b]">
            3. Confidentiality & NDA
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
            Client CAD files, BIM models, BOQs, and site documentation are
            handled under strict confidentiality protocols across our UAE and
            India engineering teams.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
