"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  Compass,
  FileText,
  FolderKanban,
  HelpCircle,
  Home,
  Images,
  Layers,
  Menu,
  Phone,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import { MUJIZA_BRAND, SERVICES } from "@/lib/mujiza-data";

interface SiteNavbarProps {
  transparentOnTop?: boolean;
}

const PRIMARY_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Wrench, hasDropdown: "services" as const },
  { href: "/work", label: "Work", icon: FolderKanban },
  { href: "/vision", label: "Vision", icon: Compass },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/about", label: "About", icon: Building2, hasDropdown: "company" as const },
  { href: "/contact", label: "Contact", icon: Phone },
];

const COMPANY_SUBLINKS = [
  { href: "/about", label: "About Mu'jiza", desc: "UAE Front-End & India Engineering Hub", icon: Building2 },
  { href: "/vision", label: "Vision & Methodology", desc: "5-Step Design Process & Quality Standards", icon: Compass },
  { href: "/faqs", label: "FAQs", desc: "Technical, Outsourcing & Delivery Answers", icon: HelpCircle },
  { href: "/blogs", label: "Engineering Insights", desc: "BIM, MEP & Manufacturing Articles", icon: FileText },
  { href: "/policies", label: "Policies & Terms", desc: "Privacy, Quality & Confidentiality", icon: ShieldCheck },
];

const MOBILE_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Wrench },
  { href: "/work", label: "Work & Capabilities", icon: FolderKanban },
  { href: "/vision", label: "Vision & Process", icon: Compass },
  { href: "/about", label: "About Us", icon: Building2 },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/blogs", label: "Insights", icon: FileText },
  { href: "/policies", label: "Policies", icon: ShieldCheck },
  { href: "/contact", label: "Contact Us", icon: Phone },
];

export function SiteNavbar({ transparentOnTop = true }: SiteNavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"services" | "company" | null>(null);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const openDropdown = (key: "services" | "company") => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setActiveDropdown(key);
  };

  const closeDropdownDelayed = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    dropdownTimerRef.current = setTimeout(() => setActiveDropdown(null), 130);
  };

  const isSolid = !transparentOnTop || scrolled || mobileOpen || activeDropdown !== null;

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isSolid
            ? "bg-[#080808]/88 backdrop-blur-xl border-b border-[#C0C0C0]/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#080808]/80 via-[#080808]/35 to-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 lg:h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
            aria-label="Mu'jiza Engineering Designs Home"
          >
            <div className="relative w-10 h-10 overflow-hidden border border-[#C0C0C0]/25 bg-[#121212] transition-colors group-hover:border-[#C9A66B]/70">
              <Image
                src="/images/mujiza-logo.jpg"
                alt="Mu'jiza Engineering Designs Logo"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-sm sm:text-base font-semibold tracking-[0.22em] text-[#F8F9FA] group-hover:text-[#C9A66B] transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {MUJIZA_BRAND.shortName}
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#C0C0C0]/75 mt-1">
                Engineering Designs
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            {PRIMARY_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              const Icon = item.icon;

              if (item.hasDropdown) {
                const dropdownKey = item.hasDropdown;
                const isOpen = activeDropdown === dropdownKey;
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => openDropdown(dropdownKey)}
                    onMouseLeave={closeDropdownDelayed}
                  >
                    <Link
                      href={item.href}
                      className={`relative px-3.5 py-2 text-[13px] font-medium tracking-wide inline-flex items-center gap-1.5 transition-colors ${
                        active ? "text-[#F8F9FA]" : "text-[#C0C0C0] hover:text-[#F8F9FA]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-[#C9A66B]/85" />
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#C9A66B]" : "text-[#C0C0C0]/70"
                        }`}
                      />
                      {active && (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          className="absolute bottom-0.5 inset-x-3 h-[1.5px] bg-gradient-to-r from-[#C9A66B] via-[#F8F9FA] to-[#C9A66B]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                    </Link>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-0 top-full pt-3 w-[340px]"
                        >
                          <div className="bg-[#0F0F10]/95 backdrop-blur-2xl border border-[#C0C0C0]/20 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                            {dropdownKey === "services" ? (
                              <div className="space-y-1">
                                <Link
                                  href="/services"
                                  className="flex items-center justify-between px-3 py-2 text-xs uppercase tracking-[0.16em] text-[#C9A66B] border-b border-[#C0C0C0]/10 mb-1 hover:bg-[#242424]/60 transition-colors"
                                >
                                  <span className="inline-flex items-center gap-2">
                                    <Layers className="w-3.5 h-3.5" />
                                    All Engineering Disciplines
                                  </span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                                {SERVICES.map((svc) => (
                                  <Link
                                    key={svc.slug}
                                    href={`/services/${svc.slug}`}
                                    className="block px-3 py-2.5 hover:bg-[#242424]/75 transition-colors group"
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-medium text-[#F8F9FA] group-hover:text-[#C9A66B] transition-colors">
                                        {svc.code} — {svc.shortTitle}
                                      </span>
                                      <ArrowUpRight className="w-3 h-3 text-[#C0C0C0]/50 group-hover:text-[#C9A66B] transition-colors" />
                                    </div>
                                    <p className="text-[11px] text-[#C0C0C0]/70 line-clamp-1 mt-0.5">
                                      {svc.discipline}
                                    </p>
                                  </Link>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-1">
                                {COMPANY_SUBLINKS.map((sub) => {
                                  const SubIcon = sub.icon;
                                  return (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className="flex items-start gap-3 px-3 py-2.5 hover:bg-[#242424]/75 transition-colors group"
                                    >
                                      <SubIcon className="w-4 h-4 text-[#C9A66B] mt-0.5 shrink-0" />
                                      <div>
                                        <div className="text-xs font-medium text-[#F8F9FA] group-hover:text-[#C9A66B] transition-colors">
                                          {sub.label}
                                        </div>
                                        <div className="text-[11px] text-[#C0C0C0]/70 mt-0.5">
                                          {sub.desc}
                                        </div>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-[13px] font-medium tracking-wide inline-flex items-center gap-1.5 transition-colors ${
                    active ? "text-[#F8F9FA]" : "text-[#C0C0C0] hover:text-[#F8F9FA]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#C9A66B]/85" />
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute bottom-0.5 inset-x-3 h-[1.5px] bg-gradient-to-r from-[#C9A66B] via-[#F8F9FA] to-[#C9A66B]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C9A66B] text-[#080808] hover:bg-[#d8b882] transition-all metallic-shine"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#C0C0C0]/25 bg-[#121212]/90 text-[#F8F9FA] hover:border-[#C9A66B] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#080808]/80 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#0C0C0E] border-l border-[#C0C0C0]/20 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between px-6 h-18 border-b border-[#C0C0C0]/15">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="text-sm font-semibold tracking-[0.2em] text-[#F8F9FA]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {MUJIZA_BRAND.shortName}
                    </span>
                    <span className="text-[11px] text-[#C9A66B] font-mono">UAE | INDIA</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 inline-flex items-center justify-center border border-[#C0C0C0]/25 text-[#F8F9FA] hover:border-[#C9A66B]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="px-4 py-6 space-y-1" aria-label="Mobile Links">
                  {MOBILE_LINKS.map((item, idx) => {
                    const Icon = item.icon;
                    const active = isLinkActive(item.href);
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * idx, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors border ${
                            active
                              ? "bg-[#242424]/80 border-[#C9A66B]/60 text-[#F8F9FA]"
                              : "border-transparent text-[#C0C0C0] hover:bg-[#242424]/40 hover:text-[#F8F9FA]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-3">
                            <Icon className="w-4 h-4 text-[#C9A66B]" />
                            <span>{item.label}</span>
                          </span>
                          <span className="text-[11px] font-mono text-[#C0C0C0]/50">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="p-6 border-t border-[#C0C0C0]/15 bg-[#080808] space-y-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C9A66B] text-[#080808] hover:bg-[#d8b882] transition-colors"
                >
                  <span>Request Engineering Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <div className="flex items-center justify-between text-xs text-[#C0C0C0]/80">
                  <a href={`tel:${MUJIZA_BRAND.contact.phoneRaw}`} className="hover:text-[#C9A66B]">
                    {MUJIZA_BRAND.contact.phoneDisplay}
                  </a>
                  <a href={`mailto:${MUJIZA_BRAND.contact.primaryEmail}`} className="hover:text-[#C9A66B]">
                    {MUJIZA_BRAND.contact.primaryEmail}
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
