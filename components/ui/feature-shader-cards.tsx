"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Warp } from "@paper-design/shaders-react"
import { Award, Clock, Compass, Handshake, Layers, TrendingUp } from "lucide-react"

interface Feature {
  title: string
  description: string
  icon: React.ReactNode
  fallbackGradient: string
}

const features: Feature[] = [
  {
    title: "Cost-Efficient Engineering",
    description:
      "UAE front-end leadership paired with India engineering back-end excellence to optimize project budgets.",
    icon: <TrendingUp className="h-10 w-10 text-white" strokeWidth={1.8} />,
    fallbackGradient: "linear-gradient(135deg, #2a0a3d 0%, #6b1457 50%, #2b0f3f 100%)",
  },
  {
    title: "24/7 Productivity",
    description:
      "Seamless cross-border collaboration delivering faster turnaround from concept brief to shop drawings.",
    icon: <Clock className="h-10 w-10 text-white" strokeWidth={1.8} />,
    fallbackGradient: "linear-gradient(135deg, #072d44 0%, #0d5c63 50%, #09364f 100%)",
  },
  {
    title: "High-Quality Deliverables",
    description:
      "Clash-free 3D/4D BIM models, FEA structural analysis, and authority-ready engineering documentation.",
    icon: <Award className="h-10 w-10 text-white" strokeWidth={1.8} />,
    fallbackGradient: "linear-gradient(135deg, #0a361a 0%, #155d34 50%, #0c3d1e 100%)",
  },
  {
    title: "Scalable Teams",
    description:
      "Flexible Civil, Structural, Architectural, MEP, and Mechanical engineering specialists on demand.",
    icon: <Layers className="h-10 w-10 text-white" strokeWidth={1.8} />,
    fallbackGradient: "linear-gradient(135deg, #3f2205 0%, #73440d 50%, #442808 100%)",
  },
  {
    title: "Stronger Partnerships",
    description:
      "Transparent client coordination, site support, and revision management built for lasting trust.",
    icon: <Handshake className="h-10 w-10 text-white" strokeWidth={1.8} />,
    fallbackGradient: "linear-gradient(135deg, #1b0f47 0%, #3a237d 50%, #241357 100%)",
  },
  {
    title: "Innovation & Precision",
    description:
      "Cutting-edge CAD, BIM, and DFM/DFA digital workflows that turn complex visions into reality.",
    icon: <Compass className="h-10 w-10 text-white" strokeWidth={1.8} />,
    fallbackGradient: "linear-gradient(135deg, #420922 0%, #78153f 50%, #470c26 100%)",
  },
]

const SHADER_CONFIGS = [
  {
    proportion: 0.3,
    softness: 0.8,
    distortion: 0.15,
    swirl: 0.6,
    swirlIterations: 6,
    shape: "checks" as const,
    shapeScale: 0.08,
    colors: ["hsl(280, 100%, 30%)", "hsl(320, 100%, 60%)", "hsl(340, 90%, 40%)", "hsl(300, 100%, 70%)"],
  },
  {
    proportion: 0.4,
    softness: 1.2,
    distortion: 0.2,
    swirl: 0.9,
    swirlIterations: 8,
    shape: "stripes" as const,
    shapeScale: 0.12,
    colors: ["hsl(200, 100%, 25%)", "hsl(180, 100%, 65%)", "hsl(160, 90%, 35%)", "hsl(190, 100%, 75%)"],
  },
  {
    proportion: 0.35,
    softness: 0.9,
    distortion: 0.18,
    swirl: 0.7,
    swirlIterations: 7,
    shape: "checks" as const,
    shapeScale: 0.1,
    colors: ["hsl(120, 100%, 25%)", "hsl(140, 100%, 60%)", "hsl(100, 90%, 30%)", "hsl(130, 100%, 70%)"],
  },
  {
    proportion: 0.45,
    softness: 1.1,
    distortion: 0.22,
    swirl: 0.8,
    swirlIterations: 8,
    shape: "stripes" as const,
    shapeScale: 0.09,
    colors: ["hsl(30, 100%, 35%)", "hsl(50, 100%, 65%)", "hsl(40, 90%, 40%)", "hsl(45, 100%, 75%)"],
  },
  {
    proportion: 0.38,
    softness: 0.95,
    distortion: 0.16,
    swirl: 0.85,
    swirlIterations: 7,
    shape: "checks" as const,
    shapeScale: 0.11,
    colors: ["hsl(250, 100%, 30%)", "hsl(270, 100%, 65%)", "hsl(260, 90%, 35%)", "hsl(265, 100%, 70%)"],
  },
  {
    proportion: 0.42,
    softness: 1.0,
    distortion: 0.19,
    swirl: 0.75,
    swirlIterations: 7,
    shape: "stripes" as const,
    shapeScale: 0.13,
    colors: ["hsl(330, 100%, 30%)", "hsl(350, 100%, 60%)", "hsl(340, 90%, 35%)", "hsl(345, 100%, 75%)"],
  },
]

export default function FeaturesCards() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    const lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4
    if (reduced || lowCores) return

    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#d24b3e] uppercase mb-3">
            Why Choose Mu&apos;jiza
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#121212] mb-4"
            style={{ fontFamily: "var(--font-changa-one), sans-serif" }}
          >
            Your Trusted Engineering Partner
          </h2>
          <p className="text-base md:text-lg text-[#4a4a48] max-w-2xl mx-auto leading-relaxed">
            Bridging distances and building better projects across the UAE and India.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const shaderConfig = SHADER_CONFIGS[index % SHADER_CONFIGS.length]
            return (
              <div key={feature.title} className="relative h-64 sm:h-76 lg:h-80">
                <div
                  className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden"
                  style={{ background: feature.fallbackGradient }}
                >
                  {inView && (
                    <Warp
                      style={{ height: "100%", width: "100%" }}
                      proportion={shaderConfig.proportion}
                      softness={shaderConfig.softness}
                      distortion={shaderConfig.distortion}
                      swirl={shaderConfig.swirl}
                      swirlIterations={shaderConfig.swirlIterations}
                      shape={shaderConfig.shape}
                      shapeScale={shaderConfig.shapeScale}
                      scale={1}
                      rotation={0}
                      speed={0.65}
                      colors={shaderConfig.colors}
                    />
                  )}
                </div>

                <div className="relative z-10 p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl h-full flex flex-col bg-black/75 border border-white/20 transition-transform duration-300 hover:-translate-y-1">
                  <div className="mb-3 sm:mb-5 filter drop-shadow-lg scale-90 sm:scale-100 origin-left">{feature.icon}</div>

                  <h3 className="text-base sm:text-xl lg:text-2xl font-bold mb-1.5 sm:mb-3 text-white leading-snug">{feature.title}</h3>

                  <p className="leading-relaxed flex-grow text-gray-100 text-xs sm:text-sm font-medium line-clamp-4 sm:line-clamp-none">
                    {feature.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-3 sm:mt-5 inline-flex items-center text-xs sm:text-sm font-bold text-gray-200 hover:text-white transition-colors"
                  >
                    <span className="mr-1.5 sm:mr-2">Learn more</span>
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
