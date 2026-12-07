"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/mujiza-data";

const CATEGORIES = ["All", ...Array.from(new Set(FAQS.map((f) => f.category)))];

export function FaqsView() {
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = category === "All" ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setOpenIndex(0);
              }}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] border transition-colors ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold"
                  : "bg-[var(--card)] text-[var(--muted)] border-[var(--border)]/20 hover:border-[var(--accent)]/60"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} className="border border-[var(--border)]/15 bg-[var(--card)]">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
              >
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-1">
                    {faq.category}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[var(--foreground)]">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--accent)] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-4 border-t border-[var(--border)]/10 text-sm text-[var(--muted)]/85 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
