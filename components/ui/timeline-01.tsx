"use client";

import Timeline from "@/components/ui/timeline-01-utils/timeline";
import { Badge } from "@/components/ui/badge";

const timelineData = [
  {
    title: "Consultancy Founded",
    description:
      "Started with a vision to bridge creative engineering concepts and constructible realities across Civil, Structural, and Architectural design.",
    date: "2022",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&auto=format&fit=max",
  },
  {
    title: "UAE Front-End & Major Projects",
    description:
      "Expanded client-facing operations in Dubai—delivering site measurements, authority approvals, MEP coordination, and 3D/4D BIM.",
    date: "2024",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=max",
  },
  {
    title: "UAE • India Dual-Hub Excellence",
    description:
      "Powering UAE and global projects with smart mechanical, structural, and BIM engineering from India—24/7 productivity and lasting partnerships.",
    date: "2026",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format&fit=max",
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
              Timeline
            </Badge>
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
                A Story Of Growth
              </h2>
              <p className="md:text-lg text-base text-muted-foreground leading-relaxed">
                Our journey reflects years of engineering precision,
                cross-border collaboration, and dedication to building wonders
                across the UAE and India.
              </p>
            </div>
          </div>
        </div>
        <div className="md:border-x border-r border-border/60 bg-transparent">
          <Timeline items={timelineData} />
        </div>
        <div className="border-x border-t border-border/60 h-18 md:h-28 bg-transparent" />
      </div>
    </section>
  );
};

export default TimelineBlock01;
