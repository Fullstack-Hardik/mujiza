import type { Metadata } from "next";
import PageShell from "@/components/page-shell";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Mu'jiza Engineering Designs in UAE and India. Call +971 56 454 9460 or email info@mujizadesigns.ae.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact Us"
      title="Let's Build Your Next Project"
      description="Reach out to our UAE & India engineering team for project consultations, BIM coordination, or proposals."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-[#1e1d1b]">
            Direct Contact
          </h2>
          <dl className="mt-4 space-y-3 text-sm text-[#4a4a48]">
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#d95f2b] uppercase">
                Phone (UAE)
              </dt>
              <dd className="mt-0.5">
                <a href={SITE_CONFIG.phoneHref} className="font-medium text-[#1e1d1b] hover:text-[#d95f2b]">
                  {SITE_CONFIG.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#d95f2b] uppercase">
                Primary Email
              </dt>
              <dd className="mt-0.5">
                <a href={`mailto:${SITE_CONFIG.email}`} className="font-medium text-[#1e1d1b] hover:text-[#d95f2b]">
                  {SITE_CONFIG.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#d95f2b] uppercase">
                Secondary Email
              </dt>
              <dd className="mt-0.5">
                <a href={`mailto:${SITE_CONFIG.secondaryEmail}`} className="font-medium text-[#1e1d1b] hover:text-[#d95f2b]">
                  {SITE_CONFIG.secondaryEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#d95f2b] uppercase">
                Website
              </dt>
              <dd className="mt-0.5">
                <a
                  href={SITE_CONFIG.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1e1d1b] hover:text-[#d95f2b]"
                >
                  mujizadesigns.ae
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-[#1e1d1b]">
            Locations & Socials
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4a4a48]">
            <strong>Hubs:</strong> {SITE_CONFIG.locations} — UAE front-end
            client coordination backed by India engineering excellence.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#1e1d1b]/15 px-4 py-2 text-xs font-semibold text-[#1e1d1b] transition-colors hover:border-[#d95f2b] hover:text-[#d95f2b]"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#1e1d1b]/15 px-4 py-2 text-xs font-semibold text-[#1e1d1b] transition-colors hover:border-[#d95f2b] hover:text-[#d95f2b]"
            >
              Instagram @Designs.mujiza
            </a>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
