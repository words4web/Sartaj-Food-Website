"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Utensils, Flame, Soup, ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export function RtcCookingGuide() {
  const t = useTranslations("home.rtcGuide");

  const steps = [
    {
      step: "01",
      badge: t("step1Badge"),
      title: t("step1Title"),
      subtitle: t("step1Sub"),
      desc: t("step1Desc"),
      icon: Utensils,
      iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/20",
    },
    {
      step: "02",
      badge: t("step2Badge"),
      title: t("step2Title"),
      subtitle: t("step2Sub"),
      desc: t("step2Desc"),
      icon: Flame,
      iconBg: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/20",
    },
    {
      step: "03",
      badge: t("step3Badge"),
      title: t("step3Title"),
      subtitle: t("step3Sub"),
      desc: t("step3Desc"),
      icon: Soup,
      iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    },
  ];

  return (
    <section className="py-6 sm:py-10 my-4 sm:my-8 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-muted/60 via-card to-background border border-border/60 shadow-xs overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2 sm:space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
            <span>{t("tag")}</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            {t("title")}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed px-2">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="flex flex-col justify-between p-5 sm:p-7 rounded-xl sm:rounded-2xl bg-card border border-border/70 hover:border-primary/40 hover:shadow-md transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <span className="text-2xl sm:text-3xl font-black text-muted-foreground/30 tracking-tight group-hover:text-primary/40 transition-colors">
                      {s.step}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground">
                      {s.badge}
                    </span>
                  </div>

                  <div
                    className={`h-11 w-11 sm:h-12 sm:w-12 rounded-xl flex items-center justify-center border mb-3 sm:mb-4 transition-transform group-hover:scale-105 duration-200 ${s.iconBg}`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs font-semibold text-primary/80 mb-2 sm:mb-3">{s.subtitle}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-5 sm:mt-6 pt-3 sm:pt-4 border-t border-border/40 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                  <span>{t("fastAndAuthentic")}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 sm:mt-10 text-center">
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
