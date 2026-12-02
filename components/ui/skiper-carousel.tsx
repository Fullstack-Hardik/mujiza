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
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=max",
    alt: "Structural Engineering & Shop Drawings",
    title: "Structural Design",
  },
  {
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format&fit=max",
    alt: "Mechanical, Piping & 3D CAD Modelling",
    title: "Mechanical & Piping",
  },
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=max",
    alt: "3D / 4D BIM & MEP Coordination",
    title: "3D / 4D BIM & MEP",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=max",
    alt: "Architectural & Master Planning",
    title: "Architectural Planning",
  },
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80&auto=format&fit=max",
    alt: "Construction Support & Quantity Estimation",
    title: "Project Delivery",
  },
];

const Skiper47 = () => {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[#f8f6f1] py-6">
      <Carousel_001
        className="w-full max-w-5xl"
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
  spaceBetween = 40,
}: {
  images: { src: string; alt: string; title?: string }[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
}) => {
  const css = `
  .Carousal_001 {
    padding-bottom: 50px !important;
  }
  .Carousal_001 .swiper-pagination-bullet-active {
    background: #d24b3e !important;
  }
  `;
  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.35,
      }}
      className={cn("w-full max-w-4xl relative", className)}
    >
      <style>{css}</style>

      <Swiper
        spaceBetween={spaceBetween}
        autoplay={
          autoplay
            ? {
                delay: 2200,
                disableOnInteraction: false,
              }
            : false
        }
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={loop}
        slidesPerView={2.43}
        coverflowEffect={{
          rotate: 0,
          slideShadows: false,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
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
            className="!h-[320px] w-full overflow-hidden rounded-2xl border border-[#121212]/10 bg-white shadow-md"
          >
            <div className="relative h-full w-full">
              <img
                className="h-full w-full object-cover"
                src={image.src}
                alt={image.alt}
              />
              {image.title && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">
                  <p className="text-sm font-semibold text-white">{image.title}</p>
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
        {showNavigation && (
          <div>
            <div className="swiper-button-next after:hidden !flex !h-10 !w-10 !items-center !justify-center !rounded-full !bg-[#121212]/70 hover:!bg-[#d24b3e] transition-colors">
              <ChevronRightIcon className="h-5 w-5 text-white" />
            </div>
            <div className="swiper-button-prev after:hidden !flex !h-10 !w-10 !items-center !justify-center !rounded-full !bg-[#121212]/70 hover:!bg-[#d24b3e] transition-colors">
              <ChevronLeftIcon className="h-5 w-5 text-white" />
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

export { Carousel_001 };
