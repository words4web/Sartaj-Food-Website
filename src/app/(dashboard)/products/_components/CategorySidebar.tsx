"use client";

import { useTranslations } from "next-intl";
import { CategoryCard } from "@/components/category/CategoryCard";
import { CategoryCardSkeleton } from "@/components/skeletons/CategorySkeleton";
import { CommonError } from "@/components/ui/common-error";
import { CategorySidebarProps } from "@/types/product/product.types";

export function CategorySidebar({
  scrollContainerRef,
  scrollState,
  isCategoriesLoading,
  categoriesError,
  refetchCategories,
  categoriesList,
}: CategorySidebarProps) {
  const t = useTranslations();
  return (
    <div className="w-full lg:w-[170px] shrink-0 lg:sticky lg:z-30 lg:top-[150px] bg-background/95 backdrop-blur-sm pb-2 lg:pb-0 rounded-2xl overflow-hidden">
      <h1 className="sr-only">{t("home.shopByCategories") || "Categories"}</h1>

      <div className="relative w-full group/scrollable">
        <div
          ref={scrollContainerRef}
          className="flex flex-row lg:flex-col gap-3 sm:gap-4 overflow-x-auto lg:overflow-y-auto lg:max-h-[calc(100vh-220px)] pb-3 sm:pb-2 custom-thin-scrollbar w-full pt-2 items-center "
        >
          {isCategoriesLoading ? (
            Array.from({ length: 6 }).map((_, idx) => <CategoryCardSkeleton key={idx} size="sm" />)
          ) : categoriesError ? (
            <CommonError compact message="Could not load categories" onRetry={refetchCategories} />
          ) : (
            categoriesList?.map((category) => (
              <CategoryCard key={category?.id || category?._id} category={category} size="sm" />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
