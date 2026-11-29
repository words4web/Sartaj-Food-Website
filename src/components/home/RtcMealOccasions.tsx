"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Clock, Sunrise, Moon, PartyPopper, ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export function RtcMealOccasions() {
  const t = useTranslations("home.rtcOccasions");

  const occasions = [
    {
      title: t("occ1Title"),
      subtitle: t("occ1Sub"),
      badge: t("occ1Badge"),
      description: t("occ1Desc"),
      icon: Clock,
      href: ROUTES.PRODUCTS(),
      color:
        "from-amber-500/15 to-orange-500/5 border-amber-500/30 text-amber-600 dark:text-amber-400",
    },
    {
      title: t("occ2Title"),
      subtitle: t("occ2Sub"),
      badge: t("occ2Badge"),
      description: t("occ2Desc"),
      icon: Sunrise,
      href: ROUTES.PRODUCTS(),
      color: "from-rose-500/15 to-pink-500/5 border-rose-500/30 text-rose-600 dark:text-rose-400",
    },
    {
      title: t("occ3Title"),
      subtitle: t("occ3Sub"),
      badge: t("occ3Badge"),
      description: t("occ3Desc"),
      icon: Moon,
      href: ROUTES.PRODUCTS(),
      color:
        "from-indigo-500/15 to-blue-500/5 border-indigo-500/30 text-indigo-600 dark:text-indigo-400",
    },
    {
      title: t("occ4Title"),
      subtitle: t("occ4Sub"),
      badge: t("occ4Badge"),
      description: t("occ4Desc"),
      icon: PartyPopper,
      href: ROUTES.PRODUCTS(),
      color:
        "from-emerald-500/15 to-teal-500/5 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    },
  ];

  return (
    <section className="py-6 sm:py-10 my-4 sm:my-8">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 mb-2">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>{t("tag")}</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t("title")}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
          </div>
          <Link
            href={ROUTES.PRODUCTS()}
            className="text-xs sm:text-sm font-semibold text-primary hover:underline flex items-center gap-1 shrink-0 self-start sm:self-auto"
          >
            <span>{t("viewFullMenu")}</span>
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {occasions.map((occ) => {
            const Icon = occ.icon;
            return (
              <Link
                key={occ.title}
                href={occ.href}
                className={`group flex flex-col justify-between p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-br ${occ.color} border hover:border-primary/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md select-none`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-background/80 backdrop-blur-sm border border-border/60 flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-background/80 text-foreground border border-border/50">
                      {occ.badge}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {occ.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground mb-2">
                    {occ.subtitle}
                  </p>
                  <p className="text-xs text-muted-foreground/90 leading-relaxed">
                    {occ.description}
                  </p>
                </div>

                <div className="mt-4 sm:mt-5 pt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                  <span>{t("browseCategory")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
