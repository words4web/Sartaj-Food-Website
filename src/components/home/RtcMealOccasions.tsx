"use client";

import Link from "next/link";
import Image from "next/image";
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
      image: "/rtc-occasions/quick-meals.webp",
      href: ROUTES.PRODUCTS(),
      color:
        "from-amber-500/15 to-orange-500/5 border-amber-500/30 text-amber-600 dark:text-amber-400",
      accentBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    },
    {
      title: t("occ2Title"),
      subtitle: t("occ2Sub"),
      badge: t("occ2Badge"),
      description: t("occ2Desc"),
      icon: Sunrise,
      image: "/rtc-occasions/breakfast.webp",
      href: ROUTES.PRODUCTS(),
      color:
        "from-rose-500/15 to-pink-500/5 border-rose-500/30 text-rose-600 dark:text-rose-400",
      accentBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    },
    {
      title: t("occ3Title"),
      subtitle: t("occ3Sub"),
      badge: t("occ3Badge"),
      description: t("occ3Desc"),
      icon: Moon,
      image: "/rtc-occasions/dinner-comfort.webp",
      href: ROUTES.PRODUCTS(),
      color:
        "from-indigo-500/15 to-blue-500/5 border-indigo-500/30 text-indigo-600 dark:text-indigo-400",
      accentBg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    },
    {
      title: t("occ4Title"),
      subtitle: t("occ4Sub"),
      badge: t("occ4Badge"),
      description: t("occ4Desc"),
      icon: PartyPopper,
      image: "/rtc-occasions/weekend-feasts.webp",
      href: ROUTES.PRODUCTS(),
      color:
        "from-emerald-500/15 to-teal-500/5 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
      accentBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {occasions.map((occ) => {
            const Icon = occ.icon;
            return (
              <div key={occ.title} className="w-full">
                <Link
                  href={occ.href}
                  className="flex md:hidden flex-col rounded-2xl border border-border/70 overflow-hidden bg-card shadow-xs active:scale-[0.99] transition-transform"
                >
                  <div className="relative w-full aspect-square bg-muted/30 overflow-hidden">
                    <Image
                      src={occ.image}
                      alt={occ.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-1 bg-card">
                    <div>
                      <h3 className="text-base font-bold text-foreground mb-1">{occ.title}</h3>
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1.5">{occ.subtitle}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{occ.description}</p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-foreground">
                      <span>{t("browseCategory")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
                    </div>
                  </div>
                </Link>

                <div className="hidden md:block group [perspective:1000px] w-full aspect-square select-none">
                  <Link
                    href={occ.href}
                    className="relative w-full h-full block rounded-2xl [transform-style:preserve-3d] transition-transform duration-700 ease-out group-hover:[transform:rotateY(180deg)] cursor-pointer shadow-sm hover:shadow-xl"
                  >
                    <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden [backface-visibility:hidden] border border-border/70 bg-card">
                      <Image
                        src={occ.image}
                        alt={occ.title}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div className="absolute bottom-3.5 inset-x-3.5">
                        <div className="rounded-xl bg-background/95 dark:bg-card/95 backdrop-blur-md px-3.5 py-2.5 border border-border/70 shadow-md">
                          <h3 className="text-sm font-bold text-foreground tracking-tight line-clamp-1">
                            {occ.title}
                          </h3>
                          <p className="text-xs font-semibold text-muted-foreground line-clamp-1 mt-0.5">
                            {occ.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`absolute inset-0 w-full h-full rounded-2xl p-5 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden] bg-gradient-to-br ${occ.color} bg-card border-2 border-primary/50 shadow-lg`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="h-10 w-10 rounded-xl bg-background/90 backdrop-blur-sm border border-border/70 flex items-center justify-center shadow-xs">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-background/90 text-foreground border border-border/60">
                            {occ.badge}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-foreground mb-1">
                          {occ.title}
                        </h3>
                        <p className="text-xs font-semibold text-primary mb-3">
                          {occ.subtitle}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {occ.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                        <span>{t("browseCategory")}</span>
                        <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <ArrowUpRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
