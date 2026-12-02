import React from "react";
import Link from "next/link";
import SiteNavbar from "@/components/site-navbar";
import { SITE_CONFIG } from "@/lib/site-data";

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PageShell({
  eyebrow,
  title,
  description,
  children,
}: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f8ff] text-[#1e1d1b]">
      <SiteNavbar />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 md:pt-16 md:pb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#d95f2b] uppercase">
            {eyebrow}
          </p>
          <h1
            className="mt-2 text-3xl font-medium tracking-tight text-[#1e1d1b] sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-changa-one), sans-serif" }}
          >
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4a4a48] sm:text-lg">
            {description}
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          {children}
        </section>
      </main>

      <footer className="border-t border-[#1e1d1b]/10 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[#4a4a48] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-semibold text-[#1e1d1b]">{SITE_CONFIG.name}</p>
            <p className="mt-0.5 text-xs">
              {SITE_CONFIG.locations} • {SITE_CONFIG.phone} • {SITE_CONFIG.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link href="/" className="hover:text-[#d95f2b]">Home</Link>
            <Link href="/services" className="hover:text-[#d95f2b]">Services</Link>
            <Link href="/work" className="hover:text-[#d95f2b]">Work</Link>
            <Link href="/about" className="hover:text-[#d95f2b]">About</Link>
            <Link href="/contact" className="hover:text-[#d95f2b]">Contact Us</Link>
            <Link href="/policies" className="hover:text-[#d95f2b]">Policies</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
