import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb?: { label: string; href?: string }[];
}

export function PageHero({ eyebrow, title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="page-hero relative pt-28 pb-10 sm:pt-36 sm:pb-20 bg-[var(--background)] border-b border-[var(--border)]/15 overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-45 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/40 via-transparent to-[var(--background)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--muted)]/70 mb-6">
            <Link href="/" className="hover:text-[var(--accent)] transition-colors">
              Home
            </Link>
            {breadcrumb.map((item) => (
              <React.Fragment key={item.label}>
                <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[var(--muted)]/40" />
                {item.href ? (
                  <Link href={item.href} className="hover:text-[var(--accent)] transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[var(--accent)]">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <p className="text-xs font-mono uppercase tracking-[0.24em] text-[var(--accent)] mb-3">
          {eyebrow}
        </p>
        <h1
          className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--foreground)] max-w-4xl leading-[1.12] break-words"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-[var(--muted)]/85 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
