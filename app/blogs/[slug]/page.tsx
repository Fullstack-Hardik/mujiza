import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, CheckCircle2, Clock } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { BLOG_ARTICLES, MUJIZA_BRAND, SERVICES } from "@/lib/mujiza-data";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_ARTICLES.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.seoDescription,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.seoDescription,
      publishedTime: post.publishedAt,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_ARTICLES.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedServices = SERVICES.filter((s) => post.relatedServiceSlugs.includes(s.slug));
  const otherArticles = BLOG_ARTICLES.filter((p) => p.slug !== post.slug);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: MUJIZA_BRAND.name,
      logo: {
        "@type": "ImageObject",
        url: "https://mujizadesigns.ae/images/mujiza-logo.jpg",
      },
    },
    image: post.image,
    mainEntityOfPage: `https://mujizadesigns.ae/blogs/${post.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://mujizadesigns.ae/" },
      { "@type": "ListItem", position: 2, name: "Insights", item: "https://mujizadesigns.ae/blogs" },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://mujizadesigns.ae/blogs/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <SiteNavbar transparentOnTop={false} />
      <main className="bg-[var(--background)] text-[var(--foreground)]">
        {[blogPostingSchema, breadcrumbSchema].map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}

        <PageHero
          eyebrow={`${post.category} • ${post.readTime}`}
          title={post.title}
          subtitle={post.excerpt}
          breadcrumb={[
            { label: "Insights", href: "/blogs" },
            { label: post.category },
          ]}
        />

        <article className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--border)]/15 text-xs font-mono text-[var(--muted)]">
              <span>By {post.author}</span>
              <div className="flex items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {post.readTime}
                </span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-[16/9] border border-[var(--border)]/20 overflow-hidden bg-[var(--card)]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            {/* Key Takeaways */}
            <div className="metallic-surface p-7 sm:p-8 space-y-4">
              <h2
                className="text-lg font-medium text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Key Engineering Takeaways
              </h2>
              <ul className="space-y-2.5">
                {post.keyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--foreground)]/90">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="space-y-8">
              {post.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3">
                  <h2
                    className="text-2xl font-medium text-[var(--foreground)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {sec.heading}
                  </h2>
                  <p className="text-base text-[var(--muted)] leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <section className="pt-8 border-t border-[var(--border)]/15 space-y-5">
                <h2
                  className="text-xl font-medium text-[var(--foreground)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Related Engineering Services
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="p-5 border border-[var(--border)]/20 bg-[var(--card)] hover:border-[var(--accent)] transition-colors group"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-[var(--accent)] mb-1">
                        <span>{svc.code} • {svc.discipline}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                        {svc.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Related Articles */}
            <section className="pt-8 border-t border-[var(--border)]/15 space-y-5">
              <h2
                className="text-xl font-medium text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Further Engineering Insights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {otherArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/blogs/${art.slug}`}
                    className="p-5 border border-[var(--border)]/20 bg-[var(--card)] hover:border-[var(--accent)] transition-colors group"
                  >
                    <div className="text-[11px] font-mono text-[var(--accent)] mb-1">
                      {art.category} • {art.readTime}
                    </div>
                    <h3 className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {art.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>

            {/* Footer Actions */}
            <div className="pt-8 border-t border-[var(--border)]/15 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--accent)]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Engineering Insights</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[var(--accent-hover)] transition-colors"
              >
                <span>Schedule Technical Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
