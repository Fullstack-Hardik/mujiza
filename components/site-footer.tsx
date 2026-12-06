"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Globe2, Mail, MapPin, Phone } from "lucide-react";
import Particles from "@/components/react-bits/Particles";
import ShinyText from "@/components/react-bits/ShinyText";
import StarBorder from "@/components/react-bits/StarBorder";
import { MUJIZA_BRAND, SERVICES } from "@/lib/mujiza-data";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#080808] text-[#F8F9FA] border-t border-[#C0C0C0]/15 overflow-hidden">
      {/* Subtle Ambient Metallic Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-35">
        <Particles
          particleCount={55}
          particleSpread={12}
          speed={0.05}
          particleColors={["#C0C0C0", "#C9A66B", "#F8F9FA"]}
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
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-14 border-b border-[#C0C0C0]/15">
          <div className="max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#C9A66B] mb-3">
              {MUJIZA_BRAND.operatingHeadline}
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[#F8F9FA]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <ShinyText
                text="Powering UAE Projects with Smart Design from India."
                color="#F8F9FA"
                shineColor="#C9A66B"
                speed={3.2}
                shineWidth={30}
              />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link href="/contact">
              <StarBorder
                as="span"
                color="#C9A66B"
                trailColor="#C0C0C0"
                duration={5}
                radius={2}
                backgroundColor="#121214"
                textColor="#F8F9FA"
                borderColor="rgba(192,192,192,0.22)"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <span>Start a Consultation</span>
                <ArrowUpRight className="w-4 h-4 text-[#C9A66B]" />
              </StarBorder>
            </Link>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative w-11 h-11 border border-[#C0C0C0]/25 overflow-hidden bg-[#121212]">
                <Image
                  src="/images/mujiza-logo.jpg"
                  alt="Mu'jiza Engineering Designs"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div>
                <div
                  className="text-base font-semibold tracking-[0.22em] text-[#F8F9FA]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {MUJIZA_BRAND.shortName}
                </div>
                <div className="text-[11px] text-[#C9A66B] tracking-[0.14em]">
                  {MUJIZA_BRAND.arabicName}
                </div>
              </div>
            </Link>

            <p className="text-sm text-[#C0C0C0]/80 leading-relaxed max-w-sm">
              {MUJIZA_BRAND.tagline}. {MUJIZA_BRAND.pillars.join(" • ")}.{" "}
              {MUJIZA_BRAND.manufacturingNote}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={MUJIZA_BRAND.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 text-xs font-mono border border-[#C0C0C0]/20 text-[#C0C0C0] hover:border-[#C9A66B] hover:text-[#F8F9FA] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={MUJIZA_BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 text-xs font-mono border border-[#C0C0C0]/20 text-[#C0C0C0] hover:border-[#C9A66B] hover:text-[#F8F9FA] transition-colors"
              >
                {MUJIZA_BRAND.contact.instagramHandle}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A66B]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C0C0C0]/85">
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
                  <Link href={link.href} className="hover:text-[#C9A66B] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A66B]">
              Engineering Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C0C0C0]/85">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-[#C9A66B] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="font-mono text-[11px] text-[#C9A66B]/75">{svc.code}</span>
                    <span>{svc.shortTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A66B]">
              Verified Channels
            </h3>
            <ul className="space-y-3 text-sm text-[#C0C0C0]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A66B] mt-0.5 shrink-0" />
                <span>
                  {MUJIZA_BRAND.contact.locationsLabel}
                  <span className="block text-xs text-[#C0C0C0]/60">
                    UAE Front-End • India Engineering Back-End
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A66B] shrink-0" />
                <a href={`tel:${MUJIZA_BRAND.contact.phoneRaw}`} className="hover:text-[#F8F9FA]">
                  {MUJIZA_BRAND.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A66B] mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${MUJIZA_BRAND.contact.primaryEmail}`}
                    className="block hover:text-[#F8F9FA]"
                  >
                    {MUJIZA_BRAND.contact.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${MUJIZA_BRAND.contact.secondaryEmail}`}
                    className="block text-xs text-[#C0C0C0]/70 hover:text-[#F8F9FA]"
                  >
                    {MUJIZA_BRAND.contact.secondaryEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe2 className="w-4 h-4 text-[#C9A66B] shrink-0" />
                <a
                  href={MUJIZA_BRAND.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F8F9FA]"
                >
                  mujizadesigns.ae
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#C0C0C0]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C0C0C0]/65">
          <p>
            © 2026 {MUJIZA_BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/policies" className="hover:text-[#F8F9FA] transition-colors">
              Privacy & Engineering Policies
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#C0C0C0] hover:text-[#C9A66B] transition-colors font-mono uppercase tracking-wider"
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
