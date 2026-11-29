"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, ChefHat } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { useGetManufacturers } from "@/services/manufacturer/manufacturer.hooks";

export function RtcVideoHero() {
  const t = useTranslations("home.rtcHero");
  const videoRef = useRef<HTMLVideoElement>(null);
  const { data: manufacturers = [] } = useGetManufacturers();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const rtcCuratedSlugs = ["sartaj", "gits", "mothers-recipe"];
  const filteredBrands = manufacturers.filter((m) =>
    rtcCuratedSlugs.includes(m?.slug?.toLowerCase?.() || ""),
  );

  const brandList =
    filteredBrands.length > 0
      ? filteredBrands
      : manufacturers.length > 0
        ? manufacturers.slice(0, 5)
        : [
            { id: "1", name: "SARTAJ", slug: "sartaj", image: "" },
            { id: "2", name: "GITS", slug: "gits", image: "" },
            { id: "3", name: "MOTHER'S RECIPE", slug: "mothers-recipe", image: "" },
          ];

  const isSmallList = brandList.length <= 5;

  return (
    <section className="relative w-full min-h-[88vh] sm:min-h-[94vh] flex flex-col justify-between overflow-hidden bg-slate-950 text-white select-none">
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/videos/rtc_hero_poster.jpg"
          className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.05]"
        >
          <source src="/videos/rtc_hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[500px] bg-gradient-to-b from-[#12A14A]/15 via-[#12A14A]/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/40 z-10" />
      </div>

      <div className="relative z-20 pt-24 sm:pt-32" />

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-5 sm:space-y-6">
        <div
          className={`will-change-[opacity,transform] transition-all duration-700 ease-out transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <div className="relative inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-extrabold tracking-wider uppercase bg-[#12A14A]/15 backdrop-blur-xl border border-[#12A14A]/50 text-[#12A14A] shadow-[0_0_25px_rgba(18,161,74,0.35)] hover:scale-105 transition-all group overflow-hidden">
            <span className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000" />
            <ChefHat className="h-4 w-4" />
            <span>{t("badge") || "Dedicated Ready To Cook Storefront"}</span>
          </div>
        </div>

        <h1
          className={`text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)] will-change-[opacity,transform] transition-all duration-800 delay-100 ease-out transform ${
            isLoaded
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-6 scale-[0.98]"
          }`}
        >
          {t("title") || "Authentic Indian Meals in"}{" "}
          <span className="relative inline-block bg-gradient-to-r from-[#12A14A] via-[#34d399] to-[#12A14A] bg-[length:200%_auto] animate-text-shimmer bg-clip-text text-transparent drop-shadow-[0_2px_25px_rgba(18,161,74,0.55)]">
            {t("minutesHighlight") || "10 Minutes"}
          </span>
        </h1>

        <p
          className={`text-sm sm:text-lg md:text-xl text-[#BFC0C0] max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md will-change-[opacity,transform] transition-all duration-800 delay-200 ease-out transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {t("desc") ||
            "Chef-crafted simmer gravies, biryani bases, and instant traditional mixes. Savor restaurant-quality Indian dining at home in Japan without chopping or hours of prep."}
        </p>

        <div
          className={`flex items-center justify-center pt-2 sm:pt-4 will-change-[opacity,transform] transition-all duration-700 delay-300 ease-out transform ${
            isLoaded ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
          }`}
        >
          <Link
            href={ROUTES.PRODUCTS()}
            className="group relative w-full sm:w-auto h-12 sm:h-14 px-9 text-sm sm:text-base font-extrabold bg-[#12A14A] hover:bg-[#0e823b] text-white rounded-full shadow-[0_0_35px_rgba(18,161,74,0.55)] hover:shadow-[0_0_55px_rgba(18,161,74,0.85)] transition-all duration-300 hover:scale-105 inline-flex items-center justify-center cursor-pointer overflow-hidden"
          >
            <span className="absolute inset-0 w-1/2 h-full bg-white/30 -skew-x-12 -translate-x-full group-hover:translate-x-[350%] transition-transform duration-700" />
            <span className="relative z-10 flex items-center">
              <span>{t("cta") || "Explore RTC Delights"}</span>
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </div>

      <div
        className={`relative z-20 w-full pt-6 pb-6 px-4 sm:px-8 will-change-[opacity,transform] transition-all duration-700 delay-400 ease-out transform ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="w-full border-t border-[#BFC0C0]/25 pt-6 pb-2">
          <div className="max-w-7xl mx-auto flex items-center justify-center">
            {isSmallList ? (
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 md:gap-16">
                {brandList.map((m: any, idx: number) => (
                  <Link
                    key={`${m.id || idx}`}
                    href={ROUTES.PRODUCTS_WITH_QUERY(`manufacturers=${m.slug || m.id}`)}
                    style={{ transitionDelay: `${450 + idx * 80}ms` }}
                    className={`flex items-center justify-center group p-2 transition-all duration-300 hover:scale-115 will-change-[opacity,transform] transform ${
                      isLoaded
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-4 scale-95"
                    }`}
                  >
                    {m.image ? (
                      <img
                        src={m.image}
                        alt={m.name}
                        className="h-12 sm:h-16 md:h-20 max-w-[200px] sm:max-w-[240px] w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <span className="text-lg sm:text-2xl font-black tracking-widest text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] group-hover:text-[#12A14A] transition-colors uppercase">
                        {m.name}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="w-full overflow-hidden flex items-center justify-center gap-8 opacity-90 hover:opacity-100 transition-opacity">
                <div className="flex animate-marquee-slow items-center gap-12 sm:gap-20">
                  {brandList.map((m: any, idx: number) => (
                    <Link
                      key={`${m.id || idx}`}
                      href={ROUTES.PRODUCTS_WITH_QUERY(`manufacturers=${m.slug || m.id}`)}
                      className="flex items-center justify-center group p-2 hover:scale-115 transition-all"
                    >
                      {m.image ? (
                        <img
                          src={m.image}
                          alt={m.name}
                          className="h-12 sm:h-16 md:h-20 w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] transition-transform group-hover:scale-110"
                        />
                      ) : (
                        <span className="text-lg sm:text-2xl font-black tracking-widest text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] group-hover:text-[#12A14A] transition-colors uppercase">
                          {m.name}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
