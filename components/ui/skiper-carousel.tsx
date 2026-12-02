"use client";

import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import React from "react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/effect-cards";

import { cn } from "@/lib/utils";

const MUJIZA_SERVICE_IMAGES = [
  {
    code: "01",
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1400&q=85&auto=format&fit=crop",
    alt: "Civil & Infrastructure Design — High-rise structural engineering",
    title: "Civil & Infrastructure",
    subtitle: "Site Development, Grading, Drainage & Utilities",
  },
  {
    code: "02",
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=85&auto=format&fit=crop",
    alt: "Structural Engineering & Shop Drawings",
    title: "Structural Design",
    subtitle: "RCC, Steel Structures, Foundation & Seismic Analysis",
  },
  {
    code: "03",
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1400&q=85&auto=format&fit=crop",
    alt: "Mechanical, Piping & 3D CAD Modelling",
    title: "Mechanical & Piping",
    subtitle: "3D CAD Modelling, FEA & Fabrication Support",
  },
  {
    code: "04",
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=85&auto=format&fit=crop",
    alt: "3D / 4D BIM & MEP Coordination",
    title: "3D / 4D BIM & MEP",
    subtitle: "HVAC, Power Distribution & Clash-Free Coordination",
  },
  {
    code: "05",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&auto=format&fit=crop",
    alt: "Architectural & Master Planning",
    title: "Architectural Planning",
    subtitle: "Conceptual Design, Commercial & Healthcare Master Plans",
  },
  {
    code: "06",
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1400&q=85&auto=format&fit=crop",
    alt: "Construction Support & Quantity Estimation",
    title: "Project Delivery",
    subtitle: "BOQ, Shop Drawings, Value Engineering & Site Support",
  },
];

const Skiper47 = () => {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-transparent py-6">
      <Carousel_001
        className="w-full max-w-6xl px-4"
        images={MUJIZA_SERVICE_IMAGES}
        showPagination
        showNavigation
        autoplay
        loop
      />
    </div>
  );
};

export { Skiper47 };

const Carousel_001 = ({
  images,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 28,
}: {
  images: { code?: string; src: string; alt: string; title?: string; subtitle?: string }[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
}) => {
  const css = `
  .Carousal_001 {
    padding-bottom: 56px !important;
    padding-top: 16px !important;
  }
  .Carousal_001 .swiper-pagination-bullet {
    width: 10px;
    height: 10px;
    background: rgba(18, 18, 18, 0.25);
    opacity: 1;
    transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .Carousal_001 .swiper-pagination-bullet-active {
    width: 30px;
    border-radius: 999px;
    background: #d24b3e !important;
  }
  `;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn("w-full relative", className)}
    >
      <style>{css}</style>

      <Swiper
        speed={900}
        spaceBetween={spaceBetween}
        autoplay={
          autoplay
            ? {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={loop}
        breakpoints={{
          0: { slidesPerView: 1.15 },
          640: { slidesPerView: 1.65 },
          1024: { slidesPerView: 2.15 },
        }}
        coverflowEffect={{
          rotate: 4,
          slideShadows: false,
          stretch: 0,
          depth: 160,
          modifier: 1.5,
        }}
        pagination={
          showPagination
            ? {
                clickable: true,
              }
            : false
        }
        navigation={
          showNavigation
            ? {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }
            : false
        }
        className="Carousal_001"
        modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
      >
        {images.map((image, index) => (
          <SwiperSlide
            key={index}
            className="group !h-[420px] md:!h-[520px] w-full overflow-hidden rounded-3xl border border-white/40 bg-[#121212] shadow-[0_24px_60px_-20px_rgba(18,18,18,0.45)]"
          >
            <div className="relative h-full w-full overflow-hidden">
              <img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-[#121212]/25 to-transparent" />
              {image.code && (
                <span className="absolute left-5 top-5 inline-flex items-center rounded-full border border-white/25 bg-[#121212]/55 px-3 py-1 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
                  {image.code}
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                {image.title && (
                  <p className="text-xl font-bold tracking-tight text-white md:text-2xl">
                    {image.title}
                  </p>
                )}
                {image.subtitle && (
                  <p className="mt-1.5 text-xs leading-relaxed text-white/85 md:text-sm">
                    {image.subtitle}
                  </p>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
        {showNavigation && (
          <div>
            <div className="swiper-button-next after:hidden !flex !h-11 !w-11 !items-center !justify-center !rounded-full !border !border-white/20 !bg-[#121212]/75 !backdrop-blur-md hover:!bg-[#d24b3e] transition-all">
              <ChevronRightIcon className="h-5 w-5 text-white" />
            </div>
            <div className="swiper-button-prev after:hidden !flex !h-11 !w-11 !items-center !justify-center !rounded-full !border !border-white/20 !bg-[#121212]/75 !backdrop-blur-md hover:!bg-[#d24b3e] transition-all">
              <ChevronLeftIcon className="h-5 w-5 text-white" />
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

export { Carousel_001 };
