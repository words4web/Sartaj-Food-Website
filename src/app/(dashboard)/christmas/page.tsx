"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useGetAllProducts, useGetDiscountedProducts } from "@/services/product/product.hooks";
import { ProductCard } from "@/components/common/ProductCard";
import { ProductGridSkeleton } from "@/components/skeletons/ProductCardSkeleton";
import { CommonError } from "@/components/ui/common-error";
import { useCachedSkeletonCount } from "@/hooks/useCachedSkeletonCount";
import { IProduct } from "@/types/product/product.types";
import { ArrowLeft, Sparkles, Filter, ChevronRight, Gift, Percent, Snowflake } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const HALDIRAM_PAGE_LIMIT = 100;

const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((mod) => mod.DotLottieReact),
  { ssr: false },
);

export default function ChristmasPage() {
  const tCommon = useTranslations("common");
  const tXmas = useTranslations("christmas");
  const [activeTab, setActiveTab] = useState("all");

  const {
    data: discountedProducts,
    isLoading: isDiscountLoading,
    isError: isDiscountError,
    refetch: refetchDiscounted,
  } = useGetDiscountedProducts({
    limit: 100,
    page: 1,
  });

  const {
    data: haldiramProducts,
    isLoading: isHaldiramLoading,
    isError: isHaldiramError,
    refetch: refetchHaldirams,
  } = useGetAllProducts({
    limit: HALDIRAM_PAGE_LIMIT,
    manufacturers: "6a27c6e3343e0d539bf4620a",
    page: 1,
  });

  const isLoading = isDiscountLoading && isHaldiramLoading;
  const isError = isDiscountError && isHaldiramError;
  const refetch = () => {
    refetchDiscounted();
    refetchHaldirams();
  };

  const rawDiscounted = (discountedProducts || []) as IProduct[];
  const rawHaldiram = (haldiramProducts || []) as IProduct[];

  const inStockDiscounted: IProduct[] = [];
  const outOfStockDiscounted: IProduct[] = [];
  const inStockHaldiram: IProduct[] = [];
  const outOfStockHaldiram: IProduct[] = [];
  const seenIds = new Set<string>();

  const isOutOfStock = (p: IProduct) =>
    p?.stockStatus === "out_of_stock" ||
    p?.stockStatus === "OUT_OF_STOCK" ||
    (p?.stockQuantity !== undefined && p?.stockQuantity <= 0);

  for (const product of rawDiscounted) {
    const id = (product?._id || product?.id) as string;
    if (id && !seenIds.has(id)) {
      seenIds.add(id);
      if (isOutOfStock(product)) {
        outOfStockDiscounted.push(product);
      } else {
        inStockDiscounted.push(product);
      }
    }
  }

  for (const product of rawHaldiram) {
    const id = (product?._id || product?.id) as string;
    if (id && !seenIds.has(id)) {
      seenIds.add(id);
      if (isOutOfStock(product)) {
        outOfStockHaldiram.push(product);
      } else {
        inStockHaldiram.push(product);
      }
    }
  }

  const allSortedProducts = [
    ...inStockDiscounted,
    ...inStockHaldiram,
    ...outOfStockDiscounted,
    ...outOfStockHaldiram,
  ];

  const skeletonCount = useCachedSkeletonCount(
    "christmas-products-count",
    isLoading ? undefined : allSortedProducts.length,
    12,
  );

  const filteredProducts = allSortedProducts.filter((product) => {
    if (activeTab === "all") return true;
    const catName =
      typeof product.category === "string"
        ? product.category
        : product.category?.name?.toLowerCase() || "";
    const prodName =
      typeof product.name === "string"
        ? product.name.toLowerCase()
        : (product.name?.en || "").toLowerCase();

    if (activeTab === "sweets") {
      return (
        catName.includes("sweet") ||
        catName.includes("mithai") ||
        prodName.includes("gulab") ||
        prodName.includes("rasgulla") ||
        prodName.includes("barfi") ||
        prodName.includes("ladoo") ||
        prodName.includes("papdi") ||
        prodName.includes("halwa") ||
        prodName.includes("kaju")
      );
    }
    if (activeTab === "namkeen") {
      return (
        catName.includes("snack") ||
        catName.includes("namkeen") ||
        prodName.includes("bhujia") ||
        prodName.includes("mixture") ||
        prodName.includes("sev") ||
        prodName.includes("nut") ||
        prodName.includes("moong") ||
        prodName.includes("khatta") ||
        prodName.includes("chips")
      );
    }
    return true;
  });

  const tabs = [
    { id: "all", label: tXmas("allItems"), count: allSortedProducts.length },
    { id: "sweets", label: tXmas("sweets"), icon: Sparkles },
    { id: "namkeen", label: tXmas("namkeen"), icon: Gift },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#064e3b]/10 via-background to-background pb-16">
      <div className="relative overflow-hidden bg-gradient-to-br from-[#7f1d1d] via-[#991b1b] to-[#064e3b] border-b border-amber-300/30 pt-6 pb-10 sm:pt-10 sm:pb-14 text-white">
        <div className="absolute -left-20 -top-20 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1.2px,transparent_1.2px)] [background-size:26px_26px] opacity-15 pointer-events-none" />
        <div className="absolute left-1 sm:left-4 top-0 w-20 h-20 sm:w-36 sm:h-36 lg:w-44 lg:h-44 pointer-events-none opacity-90 z-10">
          <DotLottieReact src="/animations/christmas-chimes.json" loop autoplay />
        </div>
        <div className="absolute right-1 sm:right-4 top-0 w-20 h-20 sm:w-36 sm:h-36 lg:w-44 lg:h-44 pointer-events-none opacity-90 z-10">
          <DotLottieReact src="/animations/christmas-chimes.json" loop autoplay />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-rose-100 hover:text-amber-300 transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{tCommon("backToHome")}</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/30 text-white text-xs font-black uppercase tracking-wider backdrop-blur-sm">
                  <Snowflake className="h-3.5 w-3.5 text-amber-200" />
                  {tXmas("badge")}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-300 to-yellow-200 text-red-950 text-xs font-black uppercase tracking-wider shadow">
                  <Percent className="h-3.5 w-3.5 stroke-[2.5]" />
                  {tXmas("discountBadge")}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                <span className="text-amber-300">{tXmas("bannerHighlight")}</span>{" "}
                {tXmas("bannerTitleRest")}
              </h1>

              <p className="text-sm sm:text-base text-rose-50/90 leading-relaxed">
                {tXmas("heroSubtitle")}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-white/10 border border-amber-300/40 rounded-2xl p-4 sm:p-5 backdrop-blur-md self-start lg:self-auto">
              <div className="w-28 h-28 sm:w-36 sm:h-36 shrink-0 pointer-events-none">
                <DotLottieReact src="/animations/christmas-tree.json" loop autoplay />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {tXmas("ticketTag")}
                </p>
                <p className="text-sm font-semibold text-white">{tXmas("ticketFooter")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#991b1b] text-white shadow-lg shadow-red-900/25"
                      : "bg-card text-foreground hover:bg-muted border border-border"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] rounded-full ${
                        isActive ? "bg-black/25 text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <Link
            href={ROUTES.PRODUCTS()}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary hover:underline"
          >
            <Filter className="h-3.5 w-3.5" />
            <span>{tXmas("viewAllProducts")}</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {isError ? (
          <CommonError onRetry={refetch} />
        ) : isLoading ? (
          <ProductGridSkeleton count={skeletonCount} />
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-2xl border border-border">
            <p className="text-muted-foreground font-medium">{tXmas("noProducts")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
