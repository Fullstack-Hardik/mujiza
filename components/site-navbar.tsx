"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  HelpCircle,
  Home,
  Images,
  Layers,
  Mail,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { MOBILE_NAV_LINKS, PRIMARY_NAV_LINKS, SITE_CONFIG } from "@/lib/site-data";

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "/": Home,
  "/services": Briefcase,
  "/work": Layers,
  "/vision": Compass,
  "/about": Building2,
  "/gallery": Images,
  "/faqs": HelpCircle,
  "/blogs": BookOpen,
  "/contact": Mail,
  "/policies": ShieldCheck,
};

export default function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-3 z-50 w-full px-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-[#1e1d1b]/10 bg-white/80 px-3.5 py-2 shadow-[0_8px_28px_-14px_rgba(30,29,27,0.16)] backdrop-blur-xl sm:px-5 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-3.5 lg:gap-5">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label={`${SITE_CONFIG.name} home`}
          >
            <img
              src="/images/mujiza-logo.jpg"
              alt={SITE_CONFIG.name}
              width={1080}
              height={360}
              fetchPriority="high"
              decoding="async"
              className="h-8 w-auto rounded-lg object-contain sm:h-9"
            />
          </Link>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px shrink-0 bg-[#1e1d1b]/12 lg:block"
          />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 text-[13px] font-medium">
              {PRIMARY_NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                const Icon = NAV_ICONS[link.href];
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 transition-colors duration-200 ${
                        isActive
                          ? "bg-[#d95f2b]/10 font-semibold text-[#d95f2b]"
                          : "text-[#1e1d1b]/80 hover:bg-[#1e1d1b]/[0.045] hover:text-[#d95f2b]"
                      }`}
                    >
                      {Icon && <Icon className="size-3.5 shrink-0 text-[#d95f2b]" />}
                      <span>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#d95f2b] px-3.5 text-[13px] font-medium text-white shadow-xs transition-colors duration-200 hover:bg-[#c85222] sm:px-4"
          >
            <span>Get in touch</span>
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#1e1d1b]/15 bg-white/90 text-[#1e1d1b] transition-colors hover:bg-[#1e1d1b]/[0.04] lg:hidden"
          >
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="site-mobile-menu"
          aria-label="Mobile"
          className="mx-auto mt-2 max-w-7xl lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-1 rounded-2xl border border-[#1e1d1b]/10 bg-white/95 p-2.5 shadow-[0_18px_40px_-20px_rgba(30,29,27,0.3)] backdrop-blur-xl sm:grid-cols-3">
            {MOBILE_NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              const Icon = NAV_ICONS[link.href];
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#d95f2b]/10 font-semibold text-[#d95f2b]"
                        : "text-[#1e1d1b]/85 hover:bg-[#1e1d1b]/[0.045] hover:text-[#d95f2b]"
                    }`}
                  >
                    {Icon && <Icon className="size-4 shrink-0 text-[#d95f2b]" />}
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
