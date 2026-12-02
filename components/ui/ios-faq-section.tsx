"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "How does Mu'jiza's UAE + India dual-hub model work?",
    answer:
      "Our UAE front-end team handles client coordination, site measurements, and authority approvals locally, while our India engineering back-end delivers detailed CAD, BIM, structural, MEP, and mechanical design—combining speed, quality, and cost efficiency.",
  },
  {
    question: "Which engineering disciplines and software do you support?",
    answer:
      "We cover Civil & Infrastructure, Structural Design (RCC & Steel), Architecture & Master Planning, MEP, 3D/4D BIM clash detection, and Mechanical & Piping using industry-standard 2D/3D CAD, BIM, and FEA tools.",
  },
  {
    question: "Can you deliver shop drawings, BOQs, and clash-free BIM models?",
    answer:
      "Yes. Every project undergoes multidisciplinary coordination and clash detection before site execution, backed by accurate Bills of Quantities (BOQs), Design Brief Reports (DBRs), and construction-ready shop and as-built drawings.",
  },
  {
    question: "What types of projects does Mu'jiza Engineering Designs handle?",
    answer:
      "We support commercial developments, hospitals and healthcare master planning, industrial and fabrication units, residential towers, and infrastructure site development across the UAE and global markets.",
  },
  {
    question: "How do you ensure quality and compliance with local regulations?",
    answer:
      "Our engineers follow strict internal QA/QC checklists, authority-ready documentation standards, seismic and structural verification, and energy conservation audits tailored to regional codes.",
  },
  {
    question: "How can we start a project or request a proposal?",
    answer:
      "Reach out via info@mujizadesigns.ae or call +971 56 454 9460 with your project brief, concept drawings, or scope requirements. Our team will review your timeline and provide a tailored engineering plan.",
  },
];

const INITIAL_COUNT = 3;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function IosFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, INITIAL_COUNT);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faqs" className="w-full py-12 px-4 sm:px-6 md:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d24b3e] uppercase">
            Quick Answers
          </p>
          <h2
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#121212] sm:text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-changa-one), sans-serif" }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        {/* iOS-inspired grouped inset card */}
        <div className="overflow-hidden rounded-[22px] border border-[#121212]/10 bg-white/85 shadow-[0_12px_36px_-18px_rgba(18,18,18,0.14)] backdrop-blur-xl">
          <div className="divide-y divide-[#121212]/8">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="transition-colors duration-200 hover:bg-[#121212]/[0.015]">
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-[18px]"
                  >
                    <span className="text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-[#121212] sm:text-[15.5px]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                        isOpen
                          ? "bg-[#d24b3e] text-white"
                          : "bg-[#121212]/[0.06] text-[#121212]/70"
                      }`}
                    >
                      <ChevronDown
                        className={`size-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                        strokeWidth={2.2}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-[13.5px] leading-relaxed text-[#4a4a48] sm:px-6 sm:pb-5 sm:text-[14.5px]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* iOS-style footer action row with See more / Show less */}
          <div className="border-t border-[#121212]/8 bg-[#f8faff]/70 px-5 py-3 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#121212]/[0.06] px-4 py-1.5 text-[13px] font-semibold text-[#121212] transition-all duration-200 hover:bg-[#d24b3e] hover:text-white active:scale-[0.98]"
            >
              <span>{showAll ? "Show less" : `See more (${FAQS.length - INITIAL_COUNT})`}</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-300 ${
                  showAll ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
