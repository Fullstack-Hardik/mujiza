import React from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/mujiza-data";

export function FaqsView() {
  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => (
        <details
          key={faq.question}
          open={idx === 0}
          className="group border border-[var(--border)]/25 bg-[var(--card)] transition-colors open:border-[var(--accent)]/55"
        >
          <summary className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div className="flex items-start gap-3.5">
              <div className="relative w-7 h-7 mt-0.5 shrink-0 border border-[var(--border)]/25 overflow-hidden bg-[var(--surface-raised)]">
                <Image
                  src="/images/mujiza-logo.png"
                  alt=""
                  fill
                  sizes="28px"
                  className="brand-logo object-contain p-0.5"
                />
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--accent)] mb-1">
                  {faq.category}
                </span>
                <span className="text-sm sm:text-base font-medium text-[var(--foreground)]">
                  {faq.question}
                </span>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-[var(--accent)] shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="px-6 pb-5 pt-4 border-t border-[var(--border)]/15 text-sm text-[var(--muted)] leading-relaxed">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
