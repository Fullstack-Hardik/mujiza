"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/mujiza-data";

export function FaqsView() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="border border-[var(--border)]/25 bg-[var(--card)]">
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
              <div className="px-6 pb-5 pt-4 border-t border-[var(--border)]/15 text-sm text-[var(--muted)] leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
