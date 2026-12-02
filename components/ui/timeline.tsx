"use client";

import React from "react";
import { motion } from "framer-motion";

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
};

const TOP_ITEMS = [
  {
    id: "01",
    label: "01. Reduced Design Errors",
    content:
      "Clash-free BIM coordination and rigorous design verification before site execution.",
  },
  {
    id: "03",
    label: "03. Improved Construction Planning",
    content:
      "Accurate schedules, BOQs, and shop drawings that keep site teams aligned.",
  },
  {
    id: "05",
    label: "05. Professional Engineering Support",
    content:
      "Dedicated UAE front-end coordination backed by India engineering excellence.",
  },
];

const BOTTOM_ITEMS = [
  {
    id: "02",
    label: "02. Better Project Visualization",
    content:
      "Detailed 3D/4D CAD and BIM models so stakeholders see every detail clearly.",
  },
  {
    id: "04",
    label: "04. Cost-Effective Solutions",
    content:
      "Value engineering and smart material optimization that protect your budget.",
  },
];

export default function Timeline({
  title = "Client Benefits",
  periodLabel = "Engineering That Creates Value",
}: TimelineProps) {
  return (
    <section
      id="benefits"
      className="w-full overflow-hidden border-t border-[#121212]/10 bg-transparent py-20 px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left editorial blueprint card */}
          <motion.div
            initial={{ opacity: 0, x: -24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="overflow-hidden rounded-2xl border border-[#121212]/10 bg-white/50 shadow-sm backdrop-blur-sm">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=max"
                  alt="Mu'jiza Engineering Designs blueprints and project planning"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#d24b3e] uppercase">
                  {periodLabel}
                </p>
                <h2
                  className="mt-1.5 text-3xl font-bold tracking-tight text-[#121212]"
                  style={{ fontFamily: "'Changa One', 'Asimovian', sans-serif" }}
                >
                  {title}
                </h2>
              </div>
            </div>
          </motion.div>

          {/* Right horizontal timeline */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            {/* Top row (01, 03, 05) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {TOP_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex flex-col justify-end border-l border-[#d24b3e]/40 pl-4 pb-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] bottom-0 size-2.5 rounded-full bg-[#d24b3e]"
                  />
                  <h3 className="text-lg font-bold text-[#121212]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a48]">
                    {item.content}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Central horizontal line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="my-2 hidden h-px w-full origin-left bg-[#d24b3e]/50 sm:block"
            />

            {/* Bottom row (02, 04) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:pl-16">
              {BOTTOM_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.15 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex flex-col justify-start border-l border-[#d24b3e]/40 pl-4 pt-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-0 size-2.5 rounded-full bg-[#d24b3e]"
                  />
                  <h3 className="text-lg font-bold text-[#121212]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a48]">
                    {item.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
