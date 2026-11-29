"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { ProductCardProps } from "@/types/product/product.types";
import { ROUTES } from "@/constants/routes";
import { CartActions } from "@/components/cart/CartActions";
import { ThemedImage, WishlistButton } from "@/components/common";
import { useAuth } from "@/hooks/useAuth";
import { getLocalizedValue, decodeHtmlEntities } from "@/utils/product/product.utils";
import { PRODUCT_BADGES } from "@/constants/product.constants";
import { Sparkles } from "lucide-react";

export function RtcProductCard({ product, badgeOverride }: ProductCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const { isAuthenticated } = useAuth();

  const id = product?._id || product?.id;
  const identifier = product?.slug || id;
  const name = getLocalizedValue(product?.name, locale);
  const rawBrand = product?.brand || (product?.manufacturer as any)?.name || "Sartaj RTC";
  const brand = decodeHtmlEntities(rawBrand);
  const price = product?.unitPrice ?? product?.price ?? 0;
  const originalPrice = product?.originalPrice;
  const isDiscounted = product?.isDiscounted || !!(originalPrice && originalPrice > price);
  const discountPercent = product?.discountPercent || product?.discountPercentage;

  const imageSrc = product?.images?.[0] || product?.image;
  const emoji = product?.emoji;

  const activeBadge = badgeOverride || product?.badge || product?.badges?.[0];

  // Extract a clean description excerpt
  const localizedDesc = getLocalizedValue(product?.description, locale);
  const descriptionExcerpt = (() => {
    if (!localizedDesc || !localizedDesc.trim()) {
      return "Authentic ready-to-cook meal crafted with traditional spices and rich aroma. Ready in minutes.";
    }
    const clean = localizedDesc
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return clean.length > 110 ? `${clean.slice(0, 105)}...` : clean;
  })();

  return (
    <div className="group relative w-full h-full flex flex-col justify-between pt-4 sm:pt-6 transition-all duration-500 ease-out hover:-translate-y-2">
      {/* 1. TOP PRODUCT IMAGE WITH ORGANIC UNIFORM PEDESTAL */}
      <div className="relative z-20 w-full px-2 sm:px-3 shrink-0 pointer-events-auto">
        <div className="relative w-full aspect-square sm:aspect-[1/1] rounded-[2rem] bg-gradient-to-b from-white via-white to-[#f7faf4] border border-[#cbe3b3]/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.08)] group-hover:shadow-[0_16px_36px_-6px_rgba(45,106,79,0.3)] group-hover:border-[#2d6a4f]/70 overflow-hidden transition-all duration-500 ease-out group-hover:-translate-y-1.5">
          {/* Subtle soft gradient highlight */}
          <div className="absolute inset-0 bg-radial-[ellipse_at_top] from-white via-transparent to-transparent opacity-80 pointer-events-none" />

          <Link
            href={ROUTES.PRODUCTS(identifier)}
            className="relative w-full h-full flex items-center justify-center p-2 sm:p-2.5 cursor-pointer"
          >
            <ThemedImage
              src={imageSrc}
              alt={typeof name === "string" ? name : "Product image"}
              emoji={emoji}
              className="w-full h-full max-h-full max-w-full object-contain scale-[1.08] drop-shadow-[0_6px_16px_rgba(0,0,0,0.14)] group-hover:scale-[1.18] group-hover:rotate-1 transition-all duration-500 ease-out"
              fallbackType="product"
            />
          </Link>

          {/* Wishlist Button */}
          {id && isAuthenticated && (
            <div className="absolute top-2.5 right-2.5 z-30">
              <WishlistButton
                productId={String(id)}
                className="h-8 w-8 rounded-full bg-white/95 hover:bg-white text-slate-800 shadow-sm border border-[#cbe3b3]/60 backdrop-blur-sm transition-all hover:scale-115 active:scale-95"
              />
            </div>
          )}

          {/* Promo / Discount Badge */}
          {isDiscounted && discountPercent && (
            <span className="absolute top-2.5 left-2.5 z-30 bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm uppercase tracking-wider group-hover:scale-105 transition-transform">
              -{discountPercent}%
            </span>
          )}
        </div>
      </div>

      {/* 2. FLOATING PRICE STAMP / SEAL (Reference: Circular stamp overlapping top & body) */}
      <div className="absolute right-0 sm:right-1 top-36 sm:top-44 z-30 pointer-events-none">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-slate-900 border-2 border-[#BFC0C0]/50 group-hover:border-[#2d6a4f] shadow-xl group-hover:shadow-[0_8px_25px_rgba(45,106,79,0.4)] flex flex-col items-center justify-center p-1 transform rotate-[-6deg] group-hover:rotate-0 group-hover:scale-110 transition-all duration-300 ease-out">
          <span className="text-[8px] sm:text-[9px] font-black tracking-widest text-[#40632b] uppercase">
            PRICE
          </span>
          <span className="text-xs sm:text-sm font-black text-slate-950 leading-tight">
            ¥{price?.toLocaleString()}
          </span>
          {isDiscounted && originalPrice && (
            <span className="text-[8px] sm:text-[9px] text-slate-400 line-through">
              ¥{originalPrice?.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* 3. CARD BODY (Smooth organic curved container with subtitle, bold title, description, and order button) */}
      <div className="-mt-8 sm:-mt-10 pt-10 sm:pt-12 pb-4 sm:pb-5 px-4 sm:px-5 rounded-[2.25rem] bg-gradient-to-b from-[#eaf8dc]/80 via-[#f7faf4] to-white border-2 border-[#cbe3b3] shadow-md group-hover:border-[#2d6a4f] group-hover:shadow-[0_20px_45px_-10px_rgba(45,106,79,0.3)] flex flex-col justify-between flex-grow transition-all duration-500 ease-out">
        <div className="flex flex-col flex-grow">
          {/* Brand & Badge Header */}
          <div className="flex items-center justify-between gap-2 mb-1.5 pt-1 h-6 shrink-0">
            <span className="text-xs sm:text-sm font-black italic tracking-wide text-[#40632b] font-serif group-hover:text-[#2d5218] transition-colors truncate">
              {brand}
            </span>
            {activeBadge ? (
              <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#2d6a4f]/20 text-[#1b4d02] border border-[#2d6a4f]/40 group-hover:bg-[#2d6a4f]/30 transition-colors shrink-0">
                <Sparkles className="h-2.5 w-2.5 text-[#2d6a4f]" />
                {activeBadge}
              </span>
            ) : null}
          </div>

          {/* Bold Product Title - Fixed 2 lines height */}
          <Link href={ROUTES.PRODUCTS(identifier)} className="block group/title mb-2">
            <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug line-clamp-2 h-10 sm:h-11 group-hover:text-[#388e00] transition-colors duration-300">
              {typeof name === "string" ? name : ""}
            </h3>
          </Link>

          {/* Description / Ingredients Excerpt - Fixed 3 lines height */}
          <p className="text-xs text-slate-600 line-clamp-3 h-12 sm:h-13 leading-relaxed mb-4 font-normal group-hover:text-slate-800 transition-colors">
            {descriptionExcerpt}
          </p>
        </div>

        {/* 4. BOTTOM ACTION ROW (Centered Order / Cart Action Button) */}
        <div className="pt-3 border-t border-[#cbe3b3]/60 flex items-center justify-center shrink-0">
          <div className="w-full sm:w-44 group-hover:scale-105 transition-transform duration-300">
            {product && <CartActions product={product} mode="card" />}
          </div>
        </div>
      </div>
    </div>
  );
}
