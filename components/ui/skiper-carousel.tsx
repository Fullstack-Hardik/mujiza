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
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&auto=format&fit=max",
    alt: "Civil & Infrastructure Design — High-rise structural engineering",
    title: "Civil & Infrastructure",
    subtitle: "Site Development, Grading & Stormwater",
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=max",
    alt: "Structural Engineering & Shop Drawings",
    title: "Structural Design",
    subtitle: "RCC, Steel Structures & Seismic Analysis",
  },
  {
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format&fit=max",
    alt: "Mechanical, Piping & 3D CAD Modelling",
    title: "Mechanical & Piping",
    subtitle: "3D Modelling, FEA & Fabrication Support",
  },
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=max",
    alt: "3D / 4D BIM & MEP Coordination",
    title: "3D / 4D BIM & MEP",
    subtitle: "HVAC, Power Distribution & Clash Detection",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=max",
    alt: "Architectural & Master Planning",
    title: "Architectural Planning",
    subtitle: "Conceptual Design & Healthcare Master Plans",
  },
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80&auto=format&fit=max",
    alt: "Construction Support & Quantity Estimation",
    title: "Project Delivery",
    subtitle: "BOQ, Value Engineering & Site Support",
  },
];

const Skiper47 = () => {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-transparent py-8">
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
  spaceBetween = 32,
}: {
  images: { src: string; alt: string; title?: string; subtitle?: string }[];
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
    padding-top: 12px !important;
  }
  .Carousal_001 .swiper-pagination-bullet {
    width: 10px;
    height: 10px;
    transition: all 0.3s ease;
  }
  .Carousal_001 .swiper-pagination-bullet-active {
    width: 28px;
    border-radius: 999px;
    background: #d24b3e !important;
  }
  `;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("w-full relative", className)}
    >
      <style>{css}</style>

      <Swiper
        speed={850}
        spaceBetween={spaceBetween}
        autoplay={
          autoplay
            ? {
                delay: 2600,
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
          0: { slidesPerView: 1.25 },
          640: { slidesPerView: 1.75 },
          1024: { slidesPerView: 2.3 },
        }}
        coverflowEffect={{
          rotate: 6,
          slideShadows: false,
          stretch: 0,
          depth: 130,
          modifier: 1.8,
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
            className="group !h-[380px] md:!h-[460px] w-full overflow-hidden rounded-3xl border border-white/30 bg-[#121212] shadow-xl"
          >
            <div className="relative h-full w-full overflow-hidden">
              <img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                src={image.src}
                alt={image.alt}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6">
                {image.title && (
                  <p className="text-lg font-bold tracking-tight text-white md:text-xl">
                    {image.title}
                  </p>
                )}
                {image.subtitle && (
                  <p className="mt-1 text-xs text-white/80 md:text-sm">
                    {image.subtitle}
                  </p>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
        {showNavigation && (
          <div>
            <div className="swiper-button-next after:hidden !flex !h-11 !w-11 !items-center !justify-center !rounded-full !bg-[#121212]/75 !backdrop-blur-md hover:!bg-[#d24b3e] transition-all">
              <ChevronRightIcon className="h-5 w-5 text-white" />
            </div>
            <div className="swiper-button-prev after:hidden !flex !h-11 !w-11 !items-center !justify-center !rounded-full !bg-[#121212]/75 !backdrop-blur-md hover:!bg-[#d24b3e] transition-all">
              <ChevronLeftIcon className="h-5 w-5 text-white" />
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

export { Carousel_001 };
