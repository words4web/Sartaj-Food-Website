export const decodeHtmlEntities = (text: string): string => {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, dec) => {
      try {
        return String.fromCharCode(parseInt(dec, 10));
      } catch {
        return "";
      }
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      try {
        return String.fromCharCode(parseInt(hex, 16));
      } catch {
        return "";
      }
    });
};

export const getLocalizedValue = (val: any, locale: string): string => {
  if (!val) return "";
  const raw = typeof val === "string" ? val : val[locale] || val?.en || "";
  return decodeHtmlEntities(raw);
};

export interface CategorySizeClasses {
  sizeClasses: string;
  innerSizeClasses: string;
  textClasses: string;
  subTextClasses: string;
  textSkeletonClasses: string;
  subTextSkeletonClasses: string;
}

export const getCategorySizeClasses = (size?: "sm" | "md" | "lg"): CategorySizeClasses => {
  const isSmall = size === "sm";
  const isLarge = size === "lg";

  let sizeClasses = "w-[150px] h-[150px] p-3";
  if (isSmall) {
    sizeClasses = "w-[120px] h-[120px] p-2";
  } else if (isLarge) {
    sizeClasses =
      "w-[140px] h-[140px] min-[380px]:w-[160px] min-[380px]:h-[160px] sm:w-[200px] sm:h-[200px] p-2.5 sm:p-4";
  }

  let innerSizeClasses = "h-22 w-22";
  if (isSmall) {
    innerSizeClasses = "h-9 w-9 sm:h-13 sm:w-13";
  } else if (isLarge) {
    innerSizeClasses = "h-20 w-20 min-[380px]:h-24 min-[380px]:w-24 sm:h-30 sm:w-30";
  }

  let textClasses = "text-xs font-bold";
  let textSkeletonClasses = "h-3.5 w-16";
  if (isSmall) {
    textClasses = "text-[10px] font-bold";
    textSkeletonClasses = "h-3 w-12";
  } else if (isLarge) {
    textClasses = "text-xs sm:text-sm font-extrabold";
    textSkeletonClasses = "h-3.5 w-20";
  }

  let subTextClasses = "text-[10px]";
  let subTextSkeletonClasses = "h-3 w-10";
  if (isSmall) {
    subTextClasses = "text-[9px]";
    subTextSkeletonClasses = "h-2.5 w-8";
  } else if (isLarge) {
    subTextClasses = "text-[10px] sm:text-xs";
    subTextSkeletonClasses = "h-3 w-12";
  }

  return {
    sizeClasses,
    innerSizeClasses,
    textClasses,
    subTextClasses,
    textSkeletonClasses,
    subTextSkeletonClasses,
  };
};

export const getCleanCategorySearchParams = (
  searchParams: URLSearchParams | string,
  keysToClear?: string[],
): URLSearchParams => {
  const params = new URLSearchParams(searchParams?.toString());
  const keys = keysToClear || ["page", "subcategory", "search", "manufacturers", "badge"];
  keys.forEach((key) => {
    params.delete(key);
  });
  return params;
};
