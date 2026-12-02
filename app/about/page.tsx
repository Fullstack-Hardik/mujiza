import type { Metadata } from "next";
import PageShell from "@/components/page-shell";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Mu'jiza Engineering Designs — a multidisciplinary Civil, Structural, Architectural, BIM, MEP, and Mechanical consultancy operating across UAE and India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About Us"
      title="Mu'jiza Engineering Designs"
      description="A multidisciplinary engineering and design consultancy bridging UAE front-end delivery with India engineering excellence."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs">
          <h2 className="text-xl font-semibold text-[#1e1d1b]">
            Who We Are
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4a4a48]">
            Mu&apos;jiza Engineering Designs delivers integrated Civil, Structural,
            Architectural, 3D/4D BIM, MEP, and Mechanical engineering solutions.
            Our team focuses on constructible accuracy, clash-free coordination,
            and cost-effective value engineering.
          </p>
        </div>

        <div className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs">
          <h2 className="text-xl font-semibold text-[#1e1d1b]">
            Dual-Hub Presence
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4a4a48]">
            Operating across {SITE_CONFIG.locations}, we combine responsive local
            client support with scalable engineering capacity. Contact us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-[#d95f2b] hover:underline"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            or{" "}
            <a
              href={SITE_CONFIG.phoneHref}
              className="font-semibold text-[#d95f2b] hover:underline"
            >
              {SITE_CONFIG.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </PageShell>
  );
}
