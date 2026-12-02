"use client";

import Timeline from "@/components/ui/timeline-01-utils/timeline";
import { Badge } from "@/components/ui/badge";

const disciplineData = [
  {
    date: "01 • Civil & Structural",
    title: "Civil & Infrastructure",
    description:
      "Structural Design (RCC, Steel, Foundation & Seismic Analysis), Site Development, Grading, Stormwater Drainage, Topographical Surveys, BOQ & Shop / As-Built Drawings.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80&auto=format&fit=crop",
  },
  {
    date: "02 • Architecture & BIM",
    title: "MEP & 3D / 4D BIM",
    description:
      "HVAC, Power Distribution (EHT/HT/LT) & Public Health Engineering, 3D/4D BIM Modelling, Clash Detection, Healthcare Master Planning, Design Brief Reports & Energy Audits.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=crop",
  },
  {
    date: "03 • Mechanical & CAM",
    title: "Mechanical & Fabrication",
    description:
      "3D CAD Modelling, 2D Production & Fabrication Drawings, FEA Structural Analysis, Piping & Plant Layouts, and DFM/DFA Manufacturing Optimization.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format&fit=crop",
  },
];

const TimelineBlock01 = () => {
  return (
    <section id="timeline" className="overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="border-x border-t border-b border-border/60 bg-transparent px-6 py-10 md:px-10 md:py-16 lg:px-16 lg:py-20">
          <div className="max-w-2xl space-y-4">
            <Badge
              variant="outline"
              className="rounded-full px-3 py-1 font-normal"
            >
              Core Disciplines
            </Badge>
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
                Built for Every Stage of Your Project
              </h2>
              <p className="md:text-lg text-base text-muted-foreground leading-relaxed">
                Mu&apos;jiza Engineering Designs bridges creative concepts and
                constructible realities across Civil, MEP, BIM, and Mechanical
                disciplines.
              </p>
            </div>
          </div>
        </div>
        <div className="md:border-x border-r border-border/60 bg-transparent">
          <Timeline items={disciplineData} />
        </div>
        <div className="border-x border-t border-border/60 h-14 md:h-24 bg-transparent" />
      </div>
    </section>
  );
};

export default TimelineBlock01;
