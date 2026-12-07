import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { BLOG_ARTICLES } from "@/lib/mujiza-data";

export const metadata: Metadata = {
  title: "Engineering Insights & Blogs",
  description:
    "Technical perspectives from Mu'jiza Engineering Designs on UAE-India dual-hub engineering, 3D BIM clash detection, and DFM/DFA manufacturing documentation.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        <PageHero
          eyebrow="Technical Journal"
          title="Engineering Insights & Briefs"
          subtitle="Focused articles on UAE-India engineering execution, BIM/MEP coordination, and manufacturing documentation standards."
          breadcrumb={[{ label: "Insights" }]}
        />

        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {BLOG_ARTICLES.map((post) => (
              <article
                key={post.slug}
                className="bg-[var(--card)] border border-[var(--border)]/15 flex flex-col overflow-hidden"
              >
                <div className="relative h-52 border-b border-[var(--border)]/15">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover opacity-85"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--background)]/85 border border-[var(--border)]/20 text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
                    {post.category}
                  </span>
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-[11px] font-mono text-[var(--muted)]/60 mb-2">
                      {post.readTime}
                    </div>
                    <h2
                      className="text-xl font-medium text-[var(--foreground)] mb-3 leading-snug"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {post.title}
                    </h2>
                    <p className="text-sm text-[var(--muted)]/80 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <ul className="space-y-2 pt-3 border-t border-[var(--border)]/12">
                      {post.keyPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-[var(--foreground)]/85">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)]/12">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
                    >
                      <span>Discuss With Engineers</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
