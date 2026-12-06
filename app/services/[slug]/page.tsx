import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Factory, MapPin } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { SERVICES } from "@/lib/mujiza-data";

export function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[#080808] text-[#F8F9FA]">
        <PageHero
          eyebrow={`${service.code} • ${service.discipline}`}
          title={service.title}
          subtitle={service.description}
          breadcrumb={[
            { label: "Services", href: "/services" },
            { label: service.shortTitle },
          ]}
        />

        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Visual + Deliverables */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 relative aspect-[16/10] border border-[#C0C0C0]/20 overflow-hidden bg-[#111114]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-[#080808]/85 border border-[#C0C0C0]/20 text-[11px] font-mono text-[#C0C0C0]">
                  Representative Sector Visual
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <h2
                  className="text-2xl sm:text-3xl font-medium text-[#F8F9FA]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Core Technical Deliverables
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.deliverables.map((item) => (
                    <div
                      key={item}
                      className="p-4 border border-[#C0C0C0]/15 bg-[#111114] flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C9A66B] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#F8F9FA]/90">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-2">
                  {service.standards.map((std) => (
                    <span
                      key={std}
                      className="px-3 py-1.5 text-xs font-mono border border-[#C9A66B]/35 bg-[#C9A66B]/10 text-[#C9A66B]"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* UAE vs India Execution Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#C0C0C0]/15">
              <div className="metallic-surface p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A66B]">
                    UAE Front-End Scope
                  </span>
                  <MapPin className="w-4 h-4 text-[#C9A66B]" />
                </div>
                <ul className="space-y-3 text-sm text-[#C0C0C0]/90">
                  {service.hubSplit.uae.map((u) => (
                    <li key={u} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#C9A66B] mt-2" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="metallic-surface p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C0C0C0]">
                    India Engineering Back-End Scope
                  </span>
                  <Factory className="w-4 h-4 text-[#C0C0C0]" />
                </div>
                <ul className="space-y-3 text-sm text-[#C0C0C0]/90">
                  {service.hubSplit.india.map((ind) => (
                    <li key={ind} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#C0C0C0] mt-2" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#C0C0C0]/15">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#C0C0C0] hover:text-[#C9A66B]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Services</span>
              </Link>
              <Link
                href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A66B] text-[#080808] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d8b882] transition-colors"
              >
                <span>Request Quote for {service.shortTitle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
