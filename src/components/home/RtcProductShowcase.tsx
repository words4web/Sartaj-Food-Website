"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Utensils, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/common/ProductCard";
import { useGetAllProducts } from "@/services/product/product.hooks";
import { ProductGridSkeleton } from "@/components/skeletons/ProductCardSkeleton";
import { ROUTES } from "@/constants/routes";
import { IProduct } from "@/types/product/product.types";

export function RtcProductShowcase() {
  const t = useTranslations("home.rtcShowcase");
  const { data: rawProducts, isLoading, isError } = useGetAllProducts({ limit: 50 });

  const products: IProduct[] = Array.isArray(rawProducts) ? rawProducts : [];

  if (isLoading) {
    return (
      <section className="py-8 sm:py-12 bg-muted/40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-baseline justify-between">
            <div className="h-8 w-64 bg-muted animate-pulse rounded-lg" />
          </div>
          <ProductGridSkeleton count={8} />
        </div>
      </section>
    );
  }

  if (isError || products.length === 0) {
    return null;
  }

  return (
    <section className="py-8 sm:py-12 my-4 rounded-2xl bg-card border border-border/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 border-b border-border/40 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 mb-2">
              <Utensils className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>{t("tag")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {t("title")}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
          </div>
          <Link
            href={ROUTES.PRODUCTS()}
            className="text-xs sm:text-sm font-semibold text-primary hover:underline flex items-center gap-1 shrink-0 self-start sm:self-auto"
          >
            <span>{t("viewCatalog")}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
