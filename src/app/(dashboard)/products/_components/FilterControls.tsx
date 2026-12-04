"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { LayoutGrid, X } from "lucide-react";
import { ManufacturerFilter } from "@/components/product/ManufacturerFilter";
import { BadgeFilter } from "@/components/product/BadgeFilter";
import { CategoryCard } from "@/components/category/CategoryCard";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ROUTES } from "@/constants/routes";
import { getLocalizedValue } from "@/utils/product/product.utils";
import { ICategory, FilterControlsProps } from "@/types/product/product.types";

export function FilterControls({
  subCategories,
  activeSubCategoryId,
  createSubcategoryUrl,
  productsLength,
  hasActiveFilters,
  locale,
  categoriesList,
}: FilterControlsProps) {
  const t = useTranslations();
  const [isCategorySheetOpen, setIsCategorySheetOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 lg:gap-4 pb-2 border-b border-border/60 sticky z-30 bg-background pt-2 px-2! top-[176px] md:top-[124px] w-full min-w-0 rounded-2xl">
      {subCategories?.length > 0 && (
        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="flex flex-nowrap gap-2 items-center overflow-x-auto pb-1 scrollbar-none">
            <Link
              href={createSubcategoryUrl()}
              className={`text-xs font-semibold px-4 py-2 rounded-full border shadow-sm transition-all duration-200 cursor-pointer select-none shrink-0 ${
                !activeSubCategoryId
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {t("common.all") || "All"}
            </Link>
            {subCategories?.map((subCat: ICategory) => {
              const subCatId = subCat?.slug || subCat?.id || subCat?._id;
              const isSubActive =
                activeSubCategoryId === subCatId ||
                activeSubCategoryId === subCat?.id ||
                activeSubCategoryId === subCat?._id;
              const subName = getLocalizedValue(subCat?.name, locale);
              return (
                <Link
                  key={subCatId}
                  href={createSubcategoryUrl(subCatId)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border shadow-sm transition-all duration-200 cursor-pointer select-none shrink-0 ${
                    isSubActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {subName}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div className={`flex flex-wrap items-center gap-2 shrink-0 ml-auto`}>
        {categoriesList && categoriesList?.length > 0 && (
          <Sheet open={isCategorySheetOpen} onOpenChange={setIsCategorySheetOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border/80 bg-card text-card-foreground hover:bg-muted/50 text-xs font-medium transition-colors cursor-pointer"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{t("home.shopByCategories") || "Categories"}</span>
              </button>
            </SheetTrigger>
            <SheetContent
              side="bottom"
              className="max-h-[80vh] rounded-t-2xl bg-card text-card-foreground"
            >
              <SheetHeader className="pb-3 border-b border-border/60">
                <SheetTitle className="text-base font-bold">
                  {t("home.shopByCategories") || "Categories"}
                </SheetTitle>
              </SheetHeader>
              <div
                onClick={() => setIsCategorySheetOpen(false)}
                className="grid grid-cols-3 sm:grid-cols-4 gap-3 py-4 overflow-y-auto max-h-[60vh] justify-items-center"
              >
                {categoriesList?.map((category) => (
                  <CategoryCard key={category?.id || category?._id} category={category} size="sm" />
                ))}
              </div>
            </SheetContent>
          </Sheet>
        )}
        <ManufacturerFilter />
        <BadgeFilter />
        {hasActiveFilters && (
          <Link
            href={ROUTES.PRODUCTS()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-destructive/20 bg-destructive/5 text-destructive hover:bg-destructive/10 text-xs font-semibold transition-all duration-200"
          >
            <X className="h-3.5 w-3.5" />
            Reset
          </Link>
        )}
      </div>
    </div>
  );
}
