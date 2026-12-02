import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/page-shell";
import { CORE_DISCIPLINES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Civil & Structural Engineering, Architecture, 3D/4D BIM, MEP Coordination, and Mechanical & Fabrication Design services across UAE and India.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Core Expertise"
      title="Engineering & Design Services"
      description="Multidisciplinary engineering solutions bridging creative concepts and constructible realities across UAE and India."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CORE_DISCIPLINES.map((item) => (
          <article
            key={item.code}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#1e1d1b]/10 bg-white/80 shadow-xs backdrop-blur-sm"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="text-xs font-semibold tracking-wider text-[#d95f2b] uppercase">
                {item.code}
              </span>
              <h2 className="mt-1.5 text-xl font-semibold text-[#1e1d1b]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
                {item.description}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#4a4a48]">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#d95f2b]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <span className="inline-block rounded-full bg-[#d95f2b]/10 px-3 py-1 text-[11px] font-semibold text-[#d95f2b]">
                  {item.badge}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-[#1e1d1b]/10 bg-white/80 p-6 text-center sm:p-8">
        <h2 className="text-xl font-semibold text-[#1e1d1b]">
          Need a tailored engineering proposal?
        </h2>
        <p className="mt-2 text-sm text-[#4a4a48]">
          Share your project brief or drawings with our UAE & India engineering team.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex items-center rounded-xl bg-[#d95f2b] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#c85222]"
        >
          Contact Us
        </Link>
      </div>
    </PageShell>
  );
}
