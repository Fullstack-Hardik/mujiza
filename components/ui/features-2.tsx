import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Building2, Check, Compass, Cpu } from "lucide-react";

const rows = [
  {
    eyebrow: "Civil & Infrastructure",
    Icon: Building2,
    title: "Building strong foundations through smart design",
    body: "Comprehensive civil, structural, and site development solutions focused on safety, functionality, and full regulatory compliance.",
    bullets: [
      "Structural Design: RCC, Steel Structures & Seismic Analysis",
      "Site Development, Grading, Stormwater & Utilities",
      "Topographical, Boundary & Construction Layout Surveys",
      "Quantity Estimation, BOQ & Shop / As-Built Drawings",
    ],
    cta: "Explore Civil Services",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&auto=format&fit=max",
    imgAlt: "Modern commercial high-rise structural engineering",
    avatars: [
      { name: "Civil Lead", initials: "CL", src: "" },
      { name: "Structural Eng", initials: "SE", src: "" },
      { name: "BIM Coord", initials: "BC", src: "" },
    ],
    stat: { value: "UAE + IN", label: "Dual-Hub Delivery" },
  },
  {
    eyebrow: "MEP & 3D / 4D BIM",
    Icon: Compass,
    title: "Coordinated architecture, MEP & digital twins",
    body: "Integrated architectural master planning and MEP systems with 3D/4D BIM clash detection before construction begins.",
    bullets: [
      "HVAC, Power Distribution (EHT/HT/LT) & Public Health",
      "3D/4D BIM Modelling & Virtual Design Construction",
      "Healthcare, Hospital & Commercial Master Planning",
      "Design Brief Reports (DBR) & Energy Conservation Audits",
    ],
    cta: "See BIM & MEP",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=max",
    imgAlt: "Construction site and BIM coordination",
    avatars: [
      { name: "MEP Lead", initials: "ML", src: "" },
      { name: "BIM Manager", initials: "BM", src: "" },
    ],
    stat: { value: "Zero", label: "On-Site Clashes" },
  },
  {
    eyebrow: "Mechanical & Fabrication",
    Icon: Cpu,
    title: "Precision engineering for modern industries",
    body: "Convert concepts into detailed, manufacturable designs with 3D CAD, FEA structural analysis, and complete production documentation.",
    bullets: [
      "3D Modelling, 2D Production Drawings & BOM",
      "FEA / Structural Analysis & Design Calculations",
      "DFM / DFA, Sheet Metal & CNC / CAM Programming",
      "Pipe Routing, Product Engineering & Revision Control",
    ],
    cta: "View Mechanical Solutions",
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format&fit=max",
    imgAlt: "Precision mechanical engineering and CAD modelling",
    avatars: [
      { name: "Mech Lead", initials: "MK", src: "" },
      { name: "FEA Specialist", initials: "FS", src: "" },
      { name: "CAM Eng", initials: "CE", src: "" },
    ],
    stat: { value: "24/7", label: "Engineering Turnaround" },
  },
];

export default function FeaturesBlock() {
  return (
    <section className="flex w-full items-center justify-center bg-[#f8f6f1] px-6 py-20 text-[#121212]">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <Badge variant="outline" className="mb-4 border-[#d24b3e]/30 text-[#d24b3e]">
            Comprehensive Services
          </Badge>
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ fontFamily: "var(--font-archivo), sans-serif" }}
          >
            Built for every stage of your project
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4a4a48]">
            Mu&apos;jiza Engineering Designs bridges creative concepts and constructible realities across Civil, MEP, BIM, and Mechanical disciplines.
          </p>
        </div>

        <div className="flex flex-col gap-0">
          {rows.map((row, index) => {
            const isEven = index % 2 === 0;
            const Icon = row.Icon;
            return (
              <div key={row.eyebrow}>
                <div
                  className={`flex flex-col gap-10 py-14 md:flex-row md:items-center md:gap-16 ${
                    isEven ? "" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex flex-1 flex-col gap-5">
                    <div className="flex items-center gap-2">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-[#121212]/15 bg-white">
                        <Icon className="size-3.5 text-[#d24b3e]" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-widest text-[#4a4a48] uppercase">
                        {row.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight sm:text-[1.75rem] sm:leading-snug">
                      {row.title}
                    </h3>

                    <p className="leading-relaxed text-[#4a4a48]">{row.body}</p>

                    <ul className="flex flex-col gap-3">
                      {row.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-3 text-sm">
                          <span className="flex size-[18px] shrink-0 items-center justify-center rounded-md bg-[#d24b3e] text-white">
                            <Check className="size-2.5" aria-hidden="true" />
                          </span>
                          <span className="text-[#121212]">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-4 border-t border-[#121212]/10 pt-5">
                      <div className="flex -space-x-2">
                        {row.avatars.map((av) => (
                          <Avatar key={av.name} className="size-7 border-2 border-[#f8f6f1]">
                            {av.src ? <AvatarImage src={av.src} alt={av.name} /> : null}
                            <AvatarFallback className="bg-[#121212] text-[10px] text-white">
                              {av.initials}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-bold tabular-nums">{row.stat.value}</span>
                        <span className="text-xs text-[#4a4a48]">{row.stat.label}</span>
                      </div>
                    </div>

                    <div>
                      <a href="#contact">
                        <Button variant="outline" size="sm">
                          {row.cta}
                          <ArrowRight className="ml-2 size-3.5" />
                        </Button>
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#121212]/10 bg-white shadow-sm md:max-w-sm">
                      <img src={row.img} alt={row.imgAlt} className="size-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 border-t border-[#121212]/10 bg-[#f8f6f1]/90 px-4 py-2.5 backdrop-blur-sm">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-md border border-[#121212]/10 bg-white">
                          <Icon className="size-3 text-[#d24b3e]" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-medium tracking-wide text-[#121212]">
                          {row.eyebrow}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {index < rows.length - 1 && <Separator className="bg-[#121212]/10" />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
