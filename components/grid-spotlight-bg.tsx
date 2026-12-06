"use client";

import { useEffect, useRef } from "react";

export default function GridSpotlightBg() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
        raf = 0;
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundImage:
          "radial-gradient(rgba(197, 163, 106, 0.14) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        maskImage:
          "radial-gradient(360px circle at var(--mx, 50%) var(--my, 30%), rgba(0,0,0,0.95), rgba(0,0,0,0.18) 65%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(360px circle at var(--mx, 50%) var(--my, 30%), rgba(0,0,0,0.95), rgba(0,0,0,0.18) 65%, transparent 100%)",
      }}
    />
  );
}
