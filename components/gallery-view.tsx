"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/mujiza-data";

const FILTERS: Array<"All" | GalleryItem["discipline"]> = [
  "All",
  "Civil",
  "BIM & MEP",
  "Mechanical",
  "Manufacturing",
];

export function GalleryView() {
  const [filter, setFilter] = useState<"All" | GalleryItem["discipline"]>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.discipline === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <div className="space-y-10">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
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
        <span className="text-xs font-mono text-[var(--muted)]/65">
          Showing {visibleItems.length} representative capability visuals
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group text-left bg-[var(--card)] border border-[var(--border)]/15 hover:border-[var(--accent)]/65 transition-all overflow-hidden flex flex-col"
          >
            <div className="relative h-60 w-full overflow-hidden border-b border-[var(--border)]/15">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--background)]/85 border border-[var(--border)]/20 text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
                {item.discipline}
              </span>
              <span className="absolute bottom-3 right-3 w-8 h-8 bg-[var(--background)]/85 border border-[var(--border)]/25 flex items-center justify-center text-[var(--foreground)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="p-6 space-y-2 flex-1">
              <h3
                className="text-lg font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.title}
              </h3>
              <p className="text-xs text-[var(--muted)]/80 leading-relaxed">{item.caption}</p>
              <p className="text-[10px] font-mono text-[var(--muted)]/55 pt-2">{item.note}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[var(--background)]/92 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-4xl w-full bg-[var(--card)] border border-[var(--border)]/25 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]/15">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                  {selected.discipline}
                </span>
                <h3 className="text-lg font-medium text-[var(--foreground)]">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="w-9 h-9 border border-[var(--border)]/25 flex items-center justify-center text-[var(--foreground)] hover:border-[var(--accent)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[var(--background)]">
              <Image
                src={selected.image}
                alt={selected.imageAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--muted)]">
              <p>{selected.caption}</p>
              <span className="font-mono text-[11px] text-[var(--accent)] shrink-0">
                {selected.note}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
