"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Utensils, ChefHat, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function RtcHeroBanner() {
  const t = useTranslations("home.rtcHero");

  return (
    <section className="relative overflow-hidden rounded-xl sm:rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-700 to-sky-800 text-white my-3 sm:my-6 p-4 sm:p-8 md:p-12 border border-blue-500/30 shadow-xl">
      <div className="absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-blue-300/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-8 lg:gap-12">
        <div className="w-full lg:max-w-2xl text-center lg:text-left space-y-2.5 sm:space-y-5">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/15 backdrop-blur-md border border-white/20 shadow-xs text-sky-100">
            <ChefHat className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-sky-300" />
            <span>{t("badge")}</span>
          </div>

          <h1 className="text-xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-xs">
            {t("title")}{" "}
            <span className="text-sky-300 font-extrabold">{t("minutesHighlight")}</span>
          </h1>

          <p className="text-[11px] sm:text-sm md:text-base text-blue-100/90 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal sm:font-medium">
            {t("desc")}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-0.5 sm:pt-2">
            <Link href={ROUTES.PRODUCTS()} className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-blue-800 hover:bg-sky-50 hover:text-blue-900 font-bold px-4 sm:px-6 py-2 sm:py-3 h-9 sm:h-12 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-base cursor-pointer"
              >
                <Utensils className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-700" />
                <span>{t("cta")}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-700" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-2.5 sm:pt-3 border-t border-white/15 text-[9px] sm:text-xs text-sky-100/90 font-medium text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-0.5 sm:gap-1">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-sky-300 shrink-0" />
              <span>{t("stepCooking")}</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-0.5 sm:gap-1">
              <ShieldCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-sky-300 shrink-0" />
              <span>{t("authentic")}</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-0.5 sm:gap-1">
              <span>🚚 {t("japanDelivery")}</span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-xs sm:max-w-sm rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-md p-3 sm:p-6 border border-white/15 shadow-xl flex flex-col items-center justify-center text-center space-y-2 sm:space-y-3">
          <div className="text-3xl sm:text-5xl md:text-6xl animate-bounce duration-1000">🍲</div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-sm sm:text-xl font-bold text-white block">
              {t("collectionTitle")}
            </span>
            <p className="text-[10px] sm:text-xs text-blue-100/80">{t("collectionDesc")}</p>
          </div>
          <div className="w-full bg-white/15 rounded-lg sm:rounded-xl p-2 sm:p-2.5 border border-white/10 text-[10px] sm:text-xs text-sky-100 flex justify-around font-semibold">
            <span>{t("signatureDishes")}</span>
            <span>⏱️ {t("cookTime")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
