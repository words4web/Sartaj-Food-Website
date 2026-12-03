"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { ArrowRight, Gift, Percent, Snowflake, Sparkles } from "lucide-react";

const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((mod) => mod.DotLottieReact),
  { ssr: false },
);

export function ChristmasBanner({ onSalePage = false }: { onSalePage?: boolean }) {
  const t = useTranslations("christmas");

  if (onSalePage) return null;

  return (
    <div className="relative overflow-hidden w-full rounded-2xl sm:rounded-3xl border border-amber-300/40 bg-gradient-to-br from-[#7f1d1d] via-[#991b1b] to-[#064e3b] py-5 px-4 sm:py-8 sm:px-8 lg:py-7 lg:px-12 shadow-2xl backdrop-blur-md transition-all duration-500 my-4 sm:my-8 text-white">
      <div className="absolute -left-10 -top-10 w-44 sm:w-64 h-44 sm:h-64 bg-amber-300/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div
        className="absolute -right-10 -bottom-10 w-48 sm:w-72 h-48 sm:h-72 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none animate-pulse"
        style={{ animationDuration: "4s" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute right-1 sm:right-4 top-0 w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 pointer-events-none opacity-90 z-10">
        <DotLottieReact src="/animations/christmas-chimes.json" loop autoplay />
      </div>

      <div className="flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8 relative z-10">
        <div className="space-y-3 sm:space-y-4 text-center lg:text-left w-full lg:flex-1 max-w-2xl mx-auto lg:mx-0">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/30 px-3 py-1 rounded-full shadow-sm backdrop-blur-sm">
              <Snowflake
                className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-amber-200 animate-spin shrink-0"
                style={{ animationDuration: "8s" }}
              />
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-black text-white">
                {t("badge")}
              </span>
            </div>
            <div className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-300 to-yellow-200 text-red-950 text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
              <Percent className="h-3 sm:h-3.5 w-3 sm:w-3.5 shrink-0 stroke-[2.5]" />
              <span>{t("discountBadge")}</span>
            </div>
          </div>

          <h3 className="text-2xl min-[420px]:text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            <span className="text-amber-300 drop-shadow-[0_2px_12px_rgba(253,224,71,0.4)]">
              {t("bannerHighlight")}
            </span>{" "}
            {t("bannerTitleRest")}
          </h3>

          <p className="text-xs sm:text-sm md:text-base text-rose-50/90 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
            {t("heroSubtitle")}
          </p>

          <div className="pt-2 flex justify-center lg:justify-start">
            <Link
              href={ROUTES.CHRISTMAS}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-red-950 font-black text-xs sm:text-base shadow-lg shadow-amber-400/25 hover:shadow-amber-300/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group w-full min-[480px]:w-auto"
            >
              <span>{t("shopNow")}</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="flex justify-center items-center gap-3 shrink-0">
          <div className="w-32 h-32 sm:w-48 sm:h-48 lg:w-56 lg:h-56 pointer-events-none shrink-0">
            <DotLottieReact src="/animations/christmas-tree.json" loop autoplay />
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 via-white/60 to-emerald-300 rounded-3xl blur opacity-40 group-hover:opacity-70 transition duration-500" />

            <div className="relative w-36 h-36 min-[420px]:w-40 min-[420px]:h-40 sm:w-60 sm:h-60 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#064e3b] to-[#022c22] border-2 border-amber-300/60 p-2.5 sm:p-4 flex flex-col items-center justify-center text-center shadow-2xl overflow-hidden">
              <div className="absolute -right-12 -top-12 w-28 h-28 bg-red-500/25 rounded-full blur-xl pointer-events-none" />
              <div className="absolute -left-12 -bottom-12 w-28 h-28 bg-amber-300/25 rounded-full blur-xl pointer-events-none" />

              <div className="bg-red-600 text-white text-[9px] sm:text-xs font-black px-2 sm:px-3 py-0.5 rounded-full uppercase tracking-widest mb-1 sm:mb-2 shadow">
                {t("ticketTag")}
              </div>

              <div className="flex items-center justify-center gap-1 text-amber-300 my-0.5 sm:my-1">
                <Gift className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                <span className="text-sm sm:text-2xl font-black tracking-tighter">
                  {t("ticketTop")}
                </span>
              </div>

              <div className="text-xl sm:text-4xl font-black text-white tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(253,224,71,0.35)]">
                {t("ticketMain")} <span className="text-amber-300">{t("ticketAccent")}</span>
              </div>

              <div className="mt-1.5 sm:mt-3 flex items-center justify-center gap-1 text-[8px] sm:text-xs text-emerald-100/90 font-semibold uppercase tracking-wider border-t border-white/15 pt-1.5 sm:pt-2 w-full">
                <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-amber-300 shrink-0" />
                <span className="truncate">{t("ticketFooter")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
