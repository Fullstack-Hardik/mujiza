import type { Metadata } from "next";
import PageShell from "@/components/page-shell";
import IosFaqSection from "@/components/ui/ios-faq-section";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Mu'jiza Engineering Designs' UAE–India delivery model, BIM coordination, shop drawings, and engineering services.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <PageShell
      eyebrow="Quick Answers"
      title="Frequently Asked Questions"
      description="Everything you need to know about working with Mu'jiza Engineering Designs across UAE and India."
    >
      <IosFaqSection />
    </PageShell>
  );
}
