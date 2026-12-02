"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const BRAND_BANNERS = [
  {
    name: "Sartaj",
    slug: "sartaj",
    image: "/rtc-brands/sartaj.webp",
  },
  {
    name: "Mother's Recipe",
    slug: "mothers-recipe",
    image: "/rtc-brands/mothers-recipe.webp",
  },
  {
    name: "GITS",
    slug: "gits",
    image: "/rtc-brands/gits.webp",
  },
];

export function RtcCookingGuide() {
  const t = useTranslations("home.rtcGuide");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % BRAND_BANNERS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + BRAND_BANNERS.length) % BRAND_BANNERS.length);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section className="py-6 sm:py-10 my-4 sm:my-8">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className="relative w-full aspect-[3/1] rounded-xl sm:rounded-3xl overflow-hidden border border-border/60 shadow-sm group touch-pan-y"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex h-full transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {BRAND_BANNERS.map((brand) => (
              <Link
                key={brand.slug}
                href={`/products?manufacturers=${encodeURIComponent(brand.slug)}`}
                className="relative w-full h-full shrink-0 block"
              >
                <Image
                  src={brand.image}
                  alt={`${brand.name} Ready to Cook`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover"
                />
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              prevSlide();
            }}
            aria-label="Previous brand banner"
            className="absolute left-1.5 sm:left-4 top-1/2 -translate-y-1/2 h-7 w-7 sm:h-10 sm:w-10 rounded-full bg-background/85 hover:bg-background text-foreground border border-border/60 shadow-md flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              nextSlide();
            }}
            aria-label="Next brand banner"
            className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 h-7 w-7 sm:h-10 sm:w-10 rounded-full bg-background/85 hover:bg-background text-foreground border border-border/60 shadow-md flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          </button>

          <div className="absolute bottom-1.5 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 sm:gap-2 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-background/70 backdrop-blur-sm border border-border/40">
            {BRAND_BANNERS.map((brand, idx) => (
              <button
                key={brand.slug}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to ${brand.name} banner`}
                className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx
                    ? "w-4 sm:w-6 bg-primary"
                    : "w-1.5 sm:w-2 bg-foreground/30 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href={ROUTES.PRODUCTS()}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md transition-all select-none"
          >
            <span>{t("exploreCta")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
