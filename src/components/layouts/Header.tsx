"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { useGetProfile } from "@/services/auth/auth.hooks";
import { useGetCart } from "@/services/cart/cart.hooks";
import { useGetWishlist } from "@/services/wishlist/wishlist.hooks";
import { useFcmLifecycle } from "@/hooks/useFcmLifecycle";
import { HeaderActions } from "./HeaderActions";
import { CategoryMarqueeStrip } from "./CategoryMarqueeStrip";
import { SearchBar } from "./SearchBar";
import { useTranslations } from "next-intl";
import { useStore } from "@/hooks/useStore";

export function Header() {
  const { isRtc } = useStore();
  const { isAuthenticated } = useAuth();
  useGetProfile(isAuthenticated);
  useGetCart(isAuthenticated);
  useGetWishlist(isAuthenticated);

  useFcmLifecycle();

  const tTranslate = useTranslations();

  return (
    <>
      {!isRtc && (
        <div className="notranslate w-full bg-[#1e293b] hover:bg-[#1a2332] text-white py-2 overflow-hidden border-b border-slate-900/60 text-base sm:text-lg font-extrabold select-none relative z-50 transition-colors">
          <div className="flex animate-marquee-slow gap-8 block hover:text-amber-300 transition-colors">
            <span>{tTranslate("common.marqueeRecommendation")}</span>
            <span>{tTranslate("common.marqueeRecommendation")}</span>
            <span>{tTranslate("common.marqueeRecommendation")}</span>
            <span>{tTranslate("common.marqueeRecommendation")}</span>
          </div>
        </div>
      )}

      <header
        className={`notranslate sticky top-0 z-50 w-full transition-colors duration-300 ${
          isRtc
            ? "bg-[#0b1320]/90 backdrop-blur-2xl border-b border-[#BFC0C0]/25 shadow-[0_4px_30px_rgba(0,0,0,0.6)] text-white"
            : "bg-background border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
        }`}
      >
        <div className="relative z-40 max-w-7xl mx-auto pl-1 pr-2 sm:px-4 py-3 grid grid-cols-[auto_1fr_auto] gap-x-2 sm:gap-x-4 gap-y-3 items-center">
          <Link href={ROUTES.HOME} className="relative flex items-center min-w-fit col-start-1">
            <svg
              viewBox="0 0 64 64"
              aria-hidden="true"
              className="pointer-events-none absolute -top-[21px] -right-[17px] h-12 w-10 rotate-[28deg] drop-shadow-sm z-10"
            >
              <path d="M12 42 C14 20, 32 10, 50 18 C44 26, 46 34, 48 42 Z" fill="#dc2626" />
              <circle cx="51" cy="19" r="6" fill="#ffffff" />
              <rect x="8" y="38" width="44" height="10" rx="5" fill="#ffffff" />
            </svg>
            <img
              src="/sartaj_logo.svg"
              alt="Sartaj Foods Logo"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <Suspense fallback={null}>
            <SearchBar className="col-span-3 md:col-span-1 md:col-start-2 order-last md:order-none w-full max-w-full md:max-w-md md:mx-auto" />
          </Suspense>

          <div className="col-start-3 justify-self-end">
            <HeaderActions />
          </div>
        </div>
        {!isRtc && <CategoryMarqueeStrip />}
      </header>
    </>
  );
}
