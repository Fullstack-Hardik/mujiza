import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Vision",
  description:
    "Our vision at Mu'jiza Engineering Designs: The Art of Building Wonders through smart engineering, 24/7 UAE–India collaboration, and precision.",
  alternates: { canonical: "/vision" },
};

const PILLARS = [
  {
    title: "The Art of Building Wonders",
    text: "We bridge creative architectural concepts and constructible engineering realities with clarity, safety, and regulatory precision.",
  },
  {
    title: "UAE Front-End + India Back-End",
    text: "Our dual-hub delivery model pairs local UAE client coordination and authority approvals with dedicated India engineering excellence.",
  },
  {
    title: "Zero On-Site Clashes",
    text: "By integrating 3D/4D BIM, MEP coordination, and value engineering early, we eliminate costly rework before site execution begins.",
  },
];

export default function VisionPage() {
  return (
    <PageShell
      eyebrow="Our Vision"
      title="Consult • Plan • Design • Execute"
      description="Powering UAE and global projects with smart, sustainable, and constructible engineering."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs"
          >
            <h2 className="text-lg font-semibold text-[#1e1d1b]">
              {pillar.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
              {pillar.text}
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
