import type { Metadata } from "next";
import PageShell from "@/components/page-shell";
import { CLIENT_BENEFITS, CORE_DISCIPLINES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore Mu'jiza Engineering Designs' multidisciplinary project workflow, clash-free BIM coordination, and client-focused engineering deliverables.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageShell
      eyebrow="Our Work & Delivery"
      title="Engineering That Creates Value"
      description="From concept planning and 3D/4D BIM coordination to construction-ready shop drawings and BOQs."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CORE_DISCIPLINES.map((d) => (
          <div
            key={d.code}
            className="rounded-2xl border border-[#1e1d1b]/10 bg-white/80 p-6 shadow-xs"
          >
            <p className="text-xs font-semibold tracking-wider text-[#d95f2b] uppercase">
              {d.code}
            </p>
            <h2 className="mt-1.5 text-lg font-semibold text-[#1e1d1b]">
              {d.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
              {d.summary} {d.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-medium text-[#1e1d1b]">
          Client Benefits Across Every Project
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_BENEFITS.map((b) => (
            <div
              key={b.id}
              className="rounded-2xl border border-[#1e1d1b]/10 bg-white/80 p-5"
            >
              <h3 className="text-base font-semibold text-[#1e1d1b]">
                {b.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a48]">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
