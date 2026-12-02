import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Engineering insights on 3D/4D BIM clash detection, value engineering, MEP coordination, and UAE–India project delivery.",
  alternates: { canonical: "/blogs" },
};

const ARTICLES = [
  {
    category: "BIM & Coordination",
    title: "Why 3D/4D BIM Clash Detection Saves Time Before Site Execution",
    summary:
      "How multidisciplinary clash detection across Structural, Architectural, and MEP models prevents costly rework on site.",
  },
  {
    category: "Value Engineering",
    title: "Balancing Structural Safety and Cost-Effective Material Optimization",
    summary:
      "Practical approaches to RCC, steel, and foundation optimization without compromising regulatory compliance.",
  },
  {
    category: "Global Delivery",
    title: "Inside the UAE Front-End + India Back-End Engineering Model",
    summary:
      "Combining local authority coordination and site responsiveness with 24/7 engineering production.",
  },
];

export default function BlogsPage() {
  return (
    <PageShell
      eyebrow="Engineering Insights"
      title="Blogs & Technical Notes"
      description="Perspectives on BIM coordination, structural design, MEP systems, and constructible engineering."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {ARTICLES.map((post) => (
          <article
            key={post.title}
            className="rounded-2xl border border-[#1e1d1b]/10 bg-white/85 p-6 shadow-xs"
          >
            <span className="text-xs font-semibold tracking-wider text-[#d95f2b] uppercase">
              {post.category}
            </span>
            <h2 className="mt-2 text-lg font-semibold leading-snug text-[#1e1d1b]">
              {post.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
              {post.summary}
            </p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
