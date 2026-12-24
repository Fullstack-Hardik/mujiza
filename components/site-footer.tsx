"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Globe2, Mail, MapPin, Phone } from "lucide-react";
import Particles from "@/components/react-bits/Particles";
import ShinyText from "@/components/react-bits/ShinyText";
import StarBorder from "@/components/react-bits/StarBorder";
import { useTheme } from "@/components/theme-provider";
import { MUJIZA_BRAND, SERVICES } from "@/lib/mujiza-data";

export function SiteFooter() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[var(--background)] text-[var(--foreground)] border-t border-[var(--border)]/15 overflow-hidden">
      {/* Subtle Moving Aurora Background */}
      <div className="footer-aurora absolute -inset-16 pointer-events-none" aria-hidden="true" />

      {/* Subtle Ambient Metallic Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-35">
        <Particles
          particleCount={55}
          particleSpread={12}
          speed={0.05}
          particleColors={isLight ? ["#555b65", "#a98648", "#15171a"] : ["#C0C0C0", "#C9A66B", "#F8F9FA"]}
          alphaParticles
          particleBaseSize={45}
          disableRotation={false}
          opacity={0.45}
        />
      </div>

      {/* Animated Top Metallic Hairline */}
      <div className="relative h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A66B]/65 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top CTA Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-14 border-b border-[var(--border)]/15">
          <div className="max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[var(--accent)] mb-3">
              {MUJIZA_BRAND.operatingHeadline}
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <ShinyText
                text="Powering UAE Projects with Smart Design from India."
                color={isLight ? "#15171a" : "#F8F9FA"}
                shineColor={isLight ? "#a98648" : "#C9A66B"}
                speed={3.2}
                shineWidth={30}
              />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link href="/contact">
              <StarBorder
                as="span"
                color="var(--accent)"
                trailColor="var(--muted)"
                duration={5}
                radius={2}
                backgroundColor="var(--surface-raised)"
                textColor="var(--foreground)"
                borderColor="var(--border)"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <span>Start a Consultation</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
              </StarBorder>
            </Link>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
              <Image
                src="/images/mujiza-logo.png"
                alt="Mu'jiza Engineering Designs"
                width={240}
                height={60}
                sizes="240px"
                className="brand-logo h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-[var(--muted)]/80 leading-relaxed max-w-sm">
              {MUJIZA_BRAND.tagline}. {MUJIZA_BRAND.pillars.join(" • ")}.{" "}
              {MUJIZA_BRAND.manufacturingNote}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={MUJIZA_BRAND.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 text-xs font-mono border border-[var(--border)]/20 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={MUJIZA_BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 text-xs font-mono border border-[var(--border)]/20 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
              >
                {MUJIZA_BRAND.contact.instagramHandle}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--muted)]/85">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/work", label: "Work & Scope" },
                { href: "/vision", label: "Vision & Process" },
                { href: "/about", label: "About Us" },
                { href: "/gallery", label: "Gallery" },
                { href: "/faqs", label: "FAQs" },
                { href: "/blogs", label: "Insights" },
                { href: "/policies", label: "Policies" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[var(--accent)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
              Engineering Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--muted)]/85">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="font-mono text-[11px] text-[var(--accent)]/75">{svc.code}</span>
                    <span>{svc.shortTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
              Verified Channels
            </h3>
            <ul className="space-y-3 text-sm text-[var(--muted)]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" />
                <span>
                  {MUJIZA_BRAND.contact.locationsLabel}
                  <span className="block text-xs text-[var(--muted)]/60">
                    UAE Front-End • India Engineering Back-End
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <a href={`tel:${MUJIZA_BRAND.contact.phoneRaw}`} className="hover:text-[var(--foreground)]">
                  {MUJIZA_BRAND.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${MUJIZA_BRAND.contact.primaryEmail}`}
                    className="block hover:text-[var(--foreground)]"
                  >
                    {MUJIZA_BRAND.contact.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${MUJIZA_BRAND.contact.secondaryEmail}`}
                    className="block text-xs text-[var(--muted)]/70 hover:text-[var(--foreground)]"
                  >
                    {MUJIZA_BRAND.contact.secondaryEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <a
                  href={MUJIZA_BRAND.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--foreground)]"
                >
                  mujizaengineeringdesigns.ae
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border)]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]/65">
          <p>
            © 2026 {MUJIZA_BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/policies" className="hover:text-[var(--foreground)] transition-colors">
              Privacy & Engineering Policies
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-mono uppercase tracking-wider"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
