import type { Metadata } from "next";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { GalleryView } from "@/components/gallery-view";

export const metadata: Metadata = {
  title: "Gallery & Capabilities Visuals",
  description:
    "Explore representative visual showcases of Mu'jiza's Civil, Structural, BIM/MEP, Mechanical, and India Manufacturing engineering capabilities.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        <PageHero
          eyebrow="Capability Showcase"
          title="Engineering & Manufacturing Gallery"
          subtitle="Representative visuals across structural steel, BIM/MEP coordination, mechanical assemblies, and CNC sheet metal production."
          breadcrumb={[{ label: "Gallery" }]}
        />

        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GalleryView />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
