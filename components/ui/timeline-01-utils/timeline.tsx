"use client";

import React from "react";
import { motion } from "framer-motion";

export interface TimelineItem {
  title: string;
  description: string;
  date: string;
  image: string;
}

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative divide-y divide-border/60">
      {/* Vertical timeline rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-0 bottom-0 hidden w-px bg-gradient-to-b from-transparent via-[#d24b3e]/40 to-transparent md:block lg:left-10"
      />

      {items.map((item, idx) => (
        <motion.div
          key={item.title + idx}
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid grid-cols-1 gap-8 px-6 py-10 md:grid-cols-12 md:gap-12 md:pl-16 md:pr-10 md:py-14 lg:pl-20 lg:pr-16"
        >
          {/* Timeline node dot */}
          <span
            aria-hidden="true"
            className="hidden md:block absolute left-[20px] top-16 size-2.5 rounded-full bg-[#d24b3e] ring-4 ring-[#f4f8ff]/80 lg:left-[36px]"
          />

          <div className="md:col-span-5 flex flex-col justify-center space-y-3">
            <span className="text-xs font-semibold tracking-widest text-[#d24b3e] uppercase">
              {item.date}
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              {item.description}
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/60 bg-white/40 shadow-sm">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
