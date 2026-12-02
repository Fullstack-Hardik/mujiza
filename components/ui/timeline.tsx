"use client";

import React, { useState } from "react";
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

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Timeline({
  title = "Client Benefits",
  periodLabel = "Engineering That Creates Value",
}: TimelineProps) {
  const [activeId, setActiveId] = useState<string>("01");

  return (
    <section
      id="benefits"
      className="w-full overflow-hidden border-t border-[#121212]/10 bg-transparent py-20 px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left editorial blueprint card */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-4"
          >
            <div className="group overflow-hidden rounded-2xl border border-[#121212]/10 bg-white/60 shadow-sm backdrop-blur-sm transition-shadow duration-300 hover:shadow-md">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=max"
                  alt="Mu'jiza Engineering Designs blueprints and project planning"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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

          {/* Right smooth horizontal timeline */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            {/* Top row (01, 03, 05) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {TOP_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20, y: -10 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.14,
                      ease: EASE,
                    }}
                    onMouseEnter={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className="group relative cursor-pointer flex flex-col justify-end border-l border-[#d24b3e]/35 pl-4 pb-6 transition-colors duration-300 hover:border-[#d24b3e]"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        scale: isActive ? 1.35 : 1,
                        boxShadow: isActive
                          ? "0 0 0 5px rgba(210, 75, 62, 0.18)"
                          : "0 0 0 0px rgba(210, 75, 62, 0)",
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className="absolute -left-[5.5px] bottom-0 z-10 size-2.5 rounded-full bg-[#d24b3e]"
                    />
                    <motion.div
                      animate={{ y: isActive ? -3 : 0 }}
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className={`rounded-xl p-3 -ml-1 transition-colors duration-300 ${
                        isActive ? "bg-white/70 shadow-xs" : "bg-transparent hover:bg-white/40"
                      }`}
                    >
                      <h3 className="text-base font-bold text-[#121212] transition-colors group-hover:text-[#d24b3e]">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a48]">
                        {item.content}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {/* Central animated horizontal track */}
            <div className="relative my-2 hidden h-3 w-full items-center sm:flex">
              <div className="h-[2px] w-full rounded-full bg-[#d24b3e]/15" />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.15, ease: EASE }}
                className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 origin-left rounded-full bg-gradient-to-r from-[#d24b3e]/40 via-[#d24b3e] to-[#d24b3e]/60"
              />
              {/* Smooth traveling pulse dot along the horizontal track */}
              <motion.span
                aria-hidden="true"
                initial={{ left: "0%", opacity: 0 }}
                whileInView={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d24b3e] shadow-[0_0_10px_2px_rgba(210,75,62,0.55)]"
              />
            </div>

            {/* Bottom row (02, 04) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:pl-16">
              {BOTTOM_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20, y: 10 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + idx * 0.16,
                      ease: EASE,
                    }}
                    onMouseEnter={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className="group relative cursor-pointer flex flex-col justify-start border-l border-[#d24b3e]/35 pl-4 pt-6 transition-colors duration-300 hover:border-[#d24b3e]"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        scale: isActive ? 1.35 : 1,
                        boxShadow: isActive
                          ? "0 0 0 5px rgba(210, 75, 62, 0.18)"
                          : "0 0 0 0px rgba(210, 75, 62, 0)",
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className="absolute -left-[5.5px] top-0 z-10 size-2.5 rounded-full bg-[#d24b3e]"
                    />
                    <motion.div
                      animate={{ y: isActive ? 3 : 0 }}
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className={`rounded-xl p-3 -ml-1 transition-colors duration-300 ${
                        isActive ? "bg-white/70 shadow-xs" : "bg-transparent hover:bg-white/40"
                      }`}
                    >
                      <h3 className="text-base font-bold text-[#121212] transition-colors group-hover:text-[#d24b3e]">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a48]">
                        {item.content}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
