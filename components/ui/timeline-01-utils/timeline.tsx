"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export interface TimelineItem {
  title: string;
  description: string;
  date: string;
  image: string;
}

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative divide-y divide-border/60">
      {/* Static muted rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-0 bottom-0 hidden w-[2px] bg-[#d24b3e]/15 md:block lg:left-10"
      />
      {/* Scroll-linked animated coral progress rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="pointer-events-none absolute left-6 top-0 bottom-0 hidden w-[2px] origin-top bg-gradient-to-b from-[#d24b3e] via-[#d24b3e] to-[#d24b3e]/60 md:block lg:left-10"
      />

      {items.map((item, idx) => (
        <motion.div
          key={item.title + idx}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid grid-cols-1 gap-8 px-6 py-10 md:grid-cols-12 md:gap-12 md:pl-16 md:pr-10 md:py-14 lg:pl-20 lg:pr-16"
        >
          {/* Animated timeline node dot */}
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.5, opacity: 0.4 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="hidden md:block absolute left-[19px] top-16 size-3 rounded-full bg-[#d24b3e] ring-4 ring-[#f4f8ff]/90 shadow-[0_0_12px_rgba(210,75,62,0.45)] lg:left-[35px]"
          />

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 flex flex-col justify-center space-y-3"
          >
            <span className="text-xs font-semibold tracking-widest text-[#d24b3e] uppercase">
              {item.date}
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              {item.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/60 bg-white/40 shadow-sm">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
              />
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
