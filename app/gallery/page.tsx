import type { Metadata } from "next";
import PageShell from "@/components/page-shell";
import { CORE_DISCIPLINES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Visual showcase of Civil, Structural, Architectural, BIM, MEP, and Mechanical engineering disciplines at Mu'jiza Engineering Designs.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <PageShell
      eyebrow="Visual Showcase"
      title="Engineering & Design Gallery"
      description="A look across our Civil, Structural, BIM, MEP, and Mechanical engineering capabilities."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CORE_DISCIPLINES.map((item) => (
          <figure
            key={item.code}
            className="overflow-hidden rounded-2xl border border-[#1e1d1b]/10 bg-white/85 shadow-xs"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <figcaption className="p-4">
              <p className="text-xs font-semibold text-[#d95f2b] uppercase">
                {item.code}
              </p>
              <p className="mt-1 text-base font-semibold text-[#1e1d1b]">
                {item.title}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </PageShell>
  );
}
