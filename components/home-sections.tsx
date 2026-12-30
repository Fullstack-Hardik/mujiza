"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cog,
  Compass,
  Factory,
  FileCheck2,
  Layers,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import BlurText from "@/components/react-bits/BlurText";
import CountUp from "@/components/react-bits/CountUp";
import FadeContent from "@/components/react-bits/FadeContent";
import GlareHover from "@/components/react-bits/GlareHover";
import GradientText from "@/components/react-bits/GradientText";
import Magnet from "@/components/react-bits/Magnet";
import SplitText from "@/components/react-bits/SplitText";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import {
  CLIENT_BENEFITS,
  DISCIPLINE_BREAKDOWN,
  ENGINEERING_PROCESS,
  ENGINEERING_SCOPE_PACK,
  FAQS,
  INDUSTRIES,
  MUJIZA_BRAND,
  SERVICES,
  UAE_INDIA_MODEL,
  VERIFIED_METRICS,
  WHY_CHOOSE_MUJIZA,
} from "@/lib/mujiza-data";

export function HomeSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSector, setActiveSector] = useState(0);
  const [sectorPaused, setSectorPaused] = useState(false);
  const [shouldLoadHeroVideo, setShouldLoadHeroVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) {
      setShouldLoadHeroVideo(true);
      return;
    }
    if (vid.paused) {
      void vid.play();
      setVideoPlaying(true);
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  useEffect(() => {
    if (sectorPaused) return;
    const timer = setInterval(() => {
      setActiveSector((prev) => (prev + 1) % INDUSTRIES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sectorPaused]);

  useEffect(() => {
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (connection?.saveData || connection?.effectiveType === "2g" || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const loadVideo = () => setShouldLoadHeroVideo(true);
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleId = idleWindow.requestIdleCallback?.(loadVideo, { timeout: 2500 });
    const timeoutId = idleId === undefined ? window.setTimeout(loadVideo, 1500) : undefined;

    return () => {
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  const currentSector = INDUSTRIES[activeSector];

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="theme-media-hero relative min-h-[85svh] lg:min-h-[90vh] flex items-center pb-10 sm:pb-16 pt-28 sm:pt-32 overflow-hidden border-b border-[var(--border)]/15">
        {/* The optimized poster paints immediately; the 6.6 MB reel waits for browser idle time. */}
        <div className="absolute inset-0 z-0 bg-[var(--background)]">
          <Image
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=60"
            alt=""
            fill
            sizes="100vw"
            quality={60}
            preload
            className="object-cover object-center opacity-65"
          />
          {shouldLoadHeroVideo && (
            <video
              ref={heroVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
              aria-hidden="true"
              onLoadedMetadata={() => {
                if (heroVideoRef.current) heroVideoRef.current.playbackRate = 0.7;
              }}
              onPlaying={() => {
                if (heroVideoRef.current) heroVideoRef.current.playbackRate = 0.7;
                setVideoPlaying(true);
              }}
              onPause={() => setVideoPlaying(false)}
            >
              <source src="/videos/home-video.mp4" type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-[#080808]/32 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/78 via-[#080808]/25 to-transparent" />
          <div className="absolute inset-0 blueprint-grid opacity-20" />
        </div>

        {/* Subtle Engineering Blueprint SVG Accents */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-28 hidden xl:block w-[440px] h-[440px] text-[var(--muted)]/12"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="170" stroke="currentColor" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="115" stroke="#C9A66B" strokeOpacity="0.28" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" />
          <rect x="85" y="85" width="230" height="230" stroke="currentColor" strokeOpacity="0.4" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-1.5 border border-[#C0C0C0]/30 bg-[#0C0C0E]/75 backdrop-blur-md">
              <span className="w-2 h-2 bg-[var(--accent)]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--muted)]">
                {MUJIZA_BRAND.contact.locationsLabel}
              </span>
              <span className="text-[var(--muted)]/40">|</span>
              <span className="text-xs text-[var(--accent)] font-medium">{MUJIZA_BRAND.arabicName}</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <SplitText
                text="Mujiza Engineering Designs"
                tag="h1"
                splitType="words"
                delay={45}
                duration={0.8}
                className="text-[clamp(2rem,6vw,4.5rem)] font-medium tracking-tight text-[var(--foreground)] leading-[1.06]"
                textAlign="left"
              />
              <div className="text-[clamp(1.65rem,4.5vw,3.75rem)] font-medium tracking-tight leading-[1.1]">
                <GradientText
                  colors={["#F8F9FA", "#C9A66B", "#C0C0C0", "#C9A66B"]}
                  animationSpeed={7}
                  className="font-medium"
                >
                  {MUJIZA_BRAND.tagline}
                </GradientText>
              </div>
            </div>

            <BlurText
              text="We provide civil, structural, BIM, MEP and mechanical engineering design for projects across the UAE, with technical and manufacturing support from India."
              delay={35}
              animateBy="words"
              className="text-base sm:text-lg text-[var(--muted)] max-w-2xl leading-relaxed"
            />

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-3">
              <Magnet padding={40} magnetStrength={3}>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-[2px] bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_8px_28px_rgba(201,166,107,0.28)] hover:bg-[var(--accent-hover)] hover:shadow-[0_12px_34px_rgba(201,166,107,0.4)] transition-all duration-300 metallic-shine"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnet>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-[2px] border border-[#C0C0C0]/40 bg-[#0C0C0E]/65 backdrop-blur-md text-[#F8F9FA] text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:border-[var(--accent)] hover:bg-[#0C0C0E]/85 hover:text-[var(--accent)] transition-all duration-300"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Bottom Scroll & Video Control */}
          <div className="mt-8 sm:mt-14 pt-6 border-t border-[var(--border)]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-6 text-sm font-mono text-[var(--muted)]/75">
              <span>UAE: Client and site coordination</span>
              <span className="hidden sm:inline text-[var(--accent)]">•</span>
              <span>India: CAD, BIM and manufacturing support</span>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-label={videoPlaying ? "Pause background video" : "Play background video"}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[var(--muted)]/80 hover:text-[var(--accent)] transition-colors"
              >
                {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{videoPlaying ? "Pause Reel" : "Play Reel"}</span>
              </button>
              <a
                href="#metrics"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
              >
                <span>Scroll to Explore</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED OPERATIONAL STRUCTURE STRIP */}
      <section id="metrics" className="border-b border-[var(--border)]/15 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {VERIFIED_METRICS.map((item, idx) => (
              <AnimatedContent key={item.label} delay={idx * 0.08} distance={24}>
                <div className="border-l border-[var(--accent)]/45 pl-5">
                  <div
                    className="text-3xl sm:text-4xl font-medium text-[var(--foreground)] tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <CountUp to={item.value} duration={1.4} />
                    {item.suffix}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)] mt-1">
                    {item.label}
                  </div>
                  <p className="text-xs text-[var(--muted)]/75 mt-1.5 leading-relaxed">
                    {item.sublabel}
                  </p>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE ENGINEERING DISCIPLINES */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)]/15 noise">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
                Core Capabilities
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Multidisciplinary Engineering &amp; Documentation
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              <span>View Full Scope</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, idx) => (
              <AnimatedContent
                key={svc.slug}
                delay={idx * 0.06}
                distance={32}
                className={idx === 0 ? "lg:col-span-2" : ""}
              >
                <SpotlightCard
                  spotlightColor="rgba(201, 166, 107, 0.16)"
                  className="h-full bg-[var(--card)] border border-[var(--border)]/15 p-0 rounded-none hover:border-[var(--accent)]/55 transition-colors"
                >
                  <GlareHover
                    width="100%"
                    height="100%"
                    background="transparent"
                    borderColor="transparent"
                    borderRadius="0px"
                    glareColor="#C9A66B"
                    glareOpacity={0.14}
                    className="items-stretch justify-start"
                  >
                    <Link href={`/services/${svc.slug}`} className="flex flex-col justify-between h-full w-full group">
                      {/* Card Image Header */}
                      <div className={`relative w-full overflow-hidden border-b border-[var(--border)]/15 bg-[var(--background)] ${idx === 0 ? "h-56 sm:h-64" : "h-48 sm:h-52"}`}>
                        <Image
                          src={svc.image}
                          alt={svc.imageAlt}
                          fill
                          sizes={idx === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
                          className="object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-[var(--card)]/35 to-transparent" />
                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
                          <span className="px-3 py-1 bg-[var(--background)]/85 backdrop-blur-md border border-[var(--border)]/20 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                            {svc.code} — {svc.discipline}
                          </span>
                          <span className="w-8 h-8 bg-[var(--background)]/85 backdrop-blur-md border border-[var(--border)]/25 flex items-center justify-center text-[var(--foreground)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-col justify-between flex-1 p-6 sm:p-8">
                        <div>
                          <h3
                            className="text-xl sm:text-2xl font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors mb-2.5"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {svc.title}
                          </h3>

                          <p className="text-sm text-[var(--muted)]/80 leading-relaxed mb-6">
                            {svc.summary}
                          </p>
                        </div>

                        <div className="pt-5 border-t border-[var(--border)]/12 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {svc.deliverables.slice(0, 4).map((del) => (
                            <div
                              key={del}
                              className="flex items-start gap-2 text-xs text-[var(--muted)]/85"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </GlareHover>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* 4. UAE FRONT-END + INDIA BACK-END DUAL-HUB MODEL */}
      <section className="py-20 sm:py-28 bg-[var(--surface)] border-b border-[var(--border)]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeContent duration={700}>
            <div className="max-w-3xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
                {MUJIZA_BRAND.operatingHeadline}
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Engineering support in the UAE and India
              </h2>
              <p className="text-base text-[var(--muted)]/85 leading-relaxed">
                {MUJIZA_BRAND.manufacturingNote}
              </p>
            </div>
          </FadeContent>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* UAE Card */}
            <AnimatedContent distance={30} delay={0.05}>
              <div className="h-full metallic-surface p-8 sm:p-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-[11px] font-mono uppercase tracking-[0.2em] bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/30">
                    {UAE_INDIA_MODEL.uae.badge}
                  </span>
                  <MapPin className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <div>
                  <h3
                    className="text-2xl font-medium text-[var(--foreground)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {UAE_INDIA_MODEL.uae.title}
                  </h3>
                  <p className="text-xs font-mono text-[var(--muted)]/70 mt-1">
                    {UAE_INDIA_MODEL.uae.location}
                  </p>
                </div>
                <p className="text-sm text-[var(--muted)]/85 leading-relaxed">
                  {UAE_INDIA_MODEL.uae.summary}
                </p>
                <ul className="space-y-3 pt-2 border-t border-[var(--border)]/12">
                  {UAE_INDIA_MODEL.uae.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-3 text-sm text-[var(--foreground)]/90">
                      <span className="w-1.5 h-1.5 bg-[var(--accent)]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContent>

            {/* India Card */}
            <AnimatedContent distance={30} delay={0.14}>
              <div className="h-full metallic-surface p-8 sm:p-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-[11px] font-mono uppercase tracking-[0.2em] bg-[#C0C0C0]/10 text-[var(--muted)] border border-[var(--border)]/25">
                    {UAE_INDIA_MODEL.india.badge}
                  </span>
                  <Factory className="w-5 h-5 text-[var(--muted)]" />
                </div>
                <div>
                  <h3
                    className="text-2xl font-medium text-[var(--foreground)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {UAE_INDIA_MODEL.india.title}
                  </h3>
                  <p className="text-xs font-mono text-[var(--muted)]/70 mt-1">
                    {UAE_INDIA_MODEL.india.location}
                  </p>
                </div>
                <p className="text-sm text-[var(--muted)]/85 leading-relaxed">
                  {UAE_INDIA_MODEL.india.summary}
                </p>
                <ul className="space-y-3 pt-2 border-t border-[var(--border)]/12">
                  {UAE_INDIA_MODEL.india.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-3 text-sm text-[var(--foreground)]/90">
                      <span className="w-1.5 h-1.5 bg-[#C0C0C0]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 4B. TECHNICAL DISCIPLINE BREAKDOWN & PROJECT SCOPE MATRIX (SEO + PDF DEPTH) */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)]/15 noise">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatedContent distance={24}>
              <article className="h-full metallic-surface p-8 sm:p-10 space-y-5">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                  {DISCIPLINE_BREAKDOWN.civil.eyebrow}
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-medium text-[var(--foreground)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {DISCIPLINE_BREAKDOWN.civil.title}
                </h2>
                <p className="text-sm text-[var(--muted)]/85 leading-relaxed">
                  {DISCIPLINE_BREAKDOWN.civil.description}
                </p>
                <ul className="space-y-2.5 pt-3 border-t border-[var(--border)]/12">
                  {DISCIPLINE_BREAKDOWN.civil.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--foreground)]/90">
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </AnimatedContent>

            <AnimatedContent distance={24} delay={0.08}>
              <article className="h-full metallic-surface p-8 sm:p-10 space-y-5">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
                  {DISCIPLINE_BREAKDOWN.mechanical.eyebrow}
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-medium text-[var(--foreground)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {DISCIPLINE_BREAKDOWN.mechanical.title}
                </h2>
                <p className="text-sm text-[var(--muted)]/85 leading-relaxed">
                  {DISCIPLINE_BREAKDOWN.mechanical.description}
                </p>
                <ul className="space-y-2.5 pt-3 border-t border-[var(--border)]/12">
                  {DISCIPLINE_BREAKDOWN.mechanical.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--foreground)]/90">
                      <CheckCircle2 className="w-4 h-4 text-[var(--muted)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </AnimatedContent>
          </div>

          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
                  Standard Engineering Package
                </p>
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[var(--foreground)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Engineering drawings and project documentation
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
              >
                <span>Request Sample Scope</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ENGINEERING_SCOPE_PACK.map((doc) => (
                <div
                  key={doc.code}
                  className="p-5 bg-[var(--card)] border border-[var(--border)]/15 hover:border-[var(--accent)]/45 transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[var(--accent)]">{doc.code}</span>
                    <FileCheck2 className="w-4 h-4 text-[var(--muted)]/45" />
                  </div>
                  <h3 className="text-sm font-medium text-[var(--foreground)]">{doc.title}</h3>
                  <p className="text-xs text-[var(--muted)]/75 leading-relaxed">{doc.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5-STEP ENGINEERING DESIGN PROCESS */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
                Structured Delivery
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                5-Phase Engineering Workflow
              </h2>
            </div>
            <Link
              href="/vision"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Vision &amp; Methodology</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {ENGINEERING_PROCESS.map((item, idx) => (
              <AnimatedContent key={item.step} delay={idx * 0.08} distance={28}>
                <div className="h-full bg-[var(--card)] border border-[var(--border)]/15 p-6 flex flex-col justify-between hover:border-[var(--accent)]/60 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl font-mono text-[var(--accent)]">{item.step}</span>
                      <Compass className="w-4 h-4 text-[var(--muted)]/45" />
                    </div>
                    <h3
                      className="text-lg font-medium text-[var(--foreground)] mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[var(--border)]/12">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
                      Output: {item.deliverable}
                    </span>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES SERVED — QUICK AUTO-SLIDE SHOWCASE */}
      <section
        className="py-20 sm:py-28 bg-[var(--surface)] border-b border-[var(--border)]/15"
        onMouseEnter={() => setSectorPaused(true)}
        onMouseLeave={() => setSectorPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
                  Industries Served
                </p>
                <span className="text-[11px] font-mono text-[var(--muted)]/65">
                  0{activeSector + 1} / 0{INDUSTRIES.length}
                </span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-medium tracking-tight text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Engineered Across Six Core Sectors
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted)]/85 leading-relaxed">
                From residential and commercial developments to heavy industrial plants, sheet metal
                manufacturing, and consultancy outsourcing, every package is built for constructability.
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {INDUSTRIES.map((ind, idx) => {
                  const isActive = idx === activeSector;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => setActiveSector(idx)}
                      className={`text-left px-3.5 py-2.5 border text-xs transition-all relative overflow-hidden ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--foreground)]"
                          : "border-[var(--border)]/15 bg-[var(--card)] text-[var(--muted)]/85 hover:border-[var(--border)]/40 hover:text-[var(--foreground)]"
                      }`}
                    >
                      <span className="relative z-10 block truncate">{ind.title}</span>
                      {isActive && !sectorPaused && (
                        <motion.span
                          key={`progress-${activeSector}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 2.4, ease: "linear" }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="pt-2">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
                >
                  <span>Explore Sector Scopes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden border border-[var(--border)]/20 bg-[var(--card)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSector.id}
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -32 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="relative h-72 sm:h-88 w-full overflow-hidden border-b border-[var(--border)]/15">
                      <Image
                        src={currentSector.image}
                        alt={currentSector.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-[var(--card)]/35 to-transparent" />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-[var(--background)]/85 backdrop-blur-md border border-[var(--border)]/25 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                        {currentSector.code}
                      </div>
                    </div>

                    <div className="p-7 sm:p-8 space-y-4">
                      <h3
                        className="text-2xl sm:text-3xl font-medium text-[var(--foreground)]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {currentSector.title}
                      </h3>
                      <p className="text-sm text-[var(--muted)]/85 leading-relaxed">
                        {currentSector.description}
                      </p>
                      <div className="pt-3 border-t border-[var(--border)]/12 flex flex-wrap gap-2">
                        {currentSector.scopeHighlights.map((hl) => (
                          <span
                            key={hl}
                            className="px-3 py-1 text-xs font-mono border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]"
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT BENEFITS & WHY CHOOSE MU'JIZA */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
                Client Outcomes
              </p>
              <h2
                className="text-3xl sm:text-4xl font-medium tracking-tight text-[var(--foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Five Measurable Engineering Guarantees
              </h2>
              <div className="space-y-4 pt-3">
                {CLIENT_BENEFITS.map((benefit) => (
                  <div
                    key={benefit.number}
                    className="flex items-start gap-4 p-4 border border-[var(--border)]/25 bg-[var(--card)]"
                  >
                    <span className="font-mono text-xs text-[var(--accent)] mt-1">{benefit.number}</span>
                    <div>
                      <h3 className="text-sm font-medium text-[var(--foreground)]">{benefit.title}</h3>
                      <p className="text-xs text-[var(--muted)]/75 mt-1 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--muted)]">
                Why Choose Mu&apos;jiza
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE_MUJIZA.map((item, idx) => (
                  <AnimatedContent key={item.title} delay={idx * 0.05} distance={20}>
                    <div className="h-full metallic-surface p-6 space-y-3">
                      <div className="w-9 h-9 border border-[var(--accent)]/35 bg-[var(--accent)]/10 flex items-center justify-center">
                        {idx % 3 === 0 ? (
                          <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                        ) : idx % 3 === 1 ? (
                          <Layers className="w-4 h-4 text-[var(--accent)]" />
                        ) : (
                          <Cog className="w-4 h-4 text-[var(--accent)]" />
                        )}
                      </div>
                      <h3
                        className="text-base font-medium text-[var(--foreground)]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs text-[var(--muted)]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </AnimatedContent>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQS & DIRECT CONSULTATION */}
      <section className="py-20 sm:py-28 bg-[var(--surface)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
              Technical Clarifications
            </p>
            <h2
              className="text-3xl sm:text-4xl font-medium tracking-tight text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.slice(0, 4).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="border border-[var(--border)]/15 bg-[var(--card)] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-medium text-[var(--foreground)]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--accent)] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[var(--muted)]/85 leading-relaxed border-t border-[var(--border)]/10 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
