"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowLeft,
  Sparkles,
  ChefHat,
  Clock,
  Flame,
  Info,
  Scale,
  Layers,
  Package,
} from "lucide-react";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { CartActions } from "@/components/cart/CartActions";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { ProductReviews } from "@/components/product/ProductReviews";
import { IProduct } from "@/types/product/product.types";
import { useAuth } from "@/hooks/useAuth";

interface RtcProductDetailProps {
  product: IProduct;
  name: string;
  description: string;
  manufacturerName?: string;
  price: number;
  originalPrice: number;
  isDiscounted: boolean;
  discountPercent: number;
  isOutOfStock: boolean;
}

export function RtcProductDetail({
  product,
  name,
  description,
  manufacturerName,
  price,
  originalPrice,
  isDiscounted,
  discountPercent,
  isOutOfStock,
}: RtcProductDetailProps) {
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();
  const { isAuthenticated } = useAuth();

  const images =
    product?.images && product.images.length > 0
      ? product.images
      : ([product?.image].filter(Boolean) as string[]);

  const [activeImage, setActiveImage] = useState<string>(images[0] || "");

  const id = product?._id || product?.id;
  const emoji = product?.emoji;
  const brand =
    manufacturerName ||
    (typeof product?.manufacturer === "object" ? product?.manufacturer?.name : product?.brand) ||
    "Sartaj RTC";

  const taxAmount = product?.tax?.amount || 0;
  const taxRate = product?.tax?.rate || 8;

  const hasSpecs =
    product?.netWeightKg !== undefined ||
    product?.caseQuantity !== undefined ||
    product?.sellingUnit ||
    product?.productType;

  return (
    <main className="relative z-10 min-h-screen bg-[#f7faf4] pb-20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-extrabold text-slate-800 bg-white hover:bg-[#eaf8dc] border-2 border-[#cbe3b3] hover:border-[#2d6a4f] rounded-full transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer hover:-translate-x-1"
          >
            <ArrowLeft className="h-4 w-4 stroke-[2.5] text-[#40632b]" />
            <span>{t("common.back") || "Back"}</span>
          </button>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2d6a4f]/15 border border-[#2d6a4f]/40 text-[#1b4d02] text-xs font-black tracking-wider uppercase shadow-xs">
            <ChefHat className="h-3.5 w-3.5 text-[#2d6a4f]" />
            <span>Ready To Cook Authentic Cuisine</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="rounded-[2.5rem] bg-white border-2 border-[#cbe3b3] shadow-[0_16px_40px_-8px_rgba(0,0,0,0.1)] p-4 sm:p-6 transition-all duration-300 hover:border-[#2d6a4f] hover:shadow-[0_20px_50px_-10px_rgba(45,106,79,0.25)]">
              <ProductImageGallery
                product={product}
                name={name}
                activeImage={activeImage}
                onSetActiveImage={setActiveImage}
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-[2.5rem] bg-gradient-to-b from-[#eaf8dc]/60 via-[#f7faf4] to-white border-2 border-[#cbe3b3] shadow-md p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbe3b3]/60 pb-4">
                <span className="text-base sm:text-lg font-black italic tracking-wide text-[#40632b] font-serif">
                  {brand}
                </span>

                <div className="flex items-center gap-2">
                  {isOutOfStock ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-red-100 text-red-700 border border-red-300">
                      <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                      {t("products.outOfStock") || "Out of Stock"}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#2d6a4f]/20 text-[#1b4d02] border border-[#2d6a4f]/50">
                      <span className="h-2 w-2 rounded-full bg-[#2d6a4f] animate-pulse" />
                      {t("products.inStock") || "In Stock"}
                    </span>
                  )}
                  {product?.sku && (
                    <span className="text-[11px] font-mono font-bold text-slate-500 bg-white/80 border border-[#cbe3b3]/80 px-2.5 py-0.5 rounded-full">
                      SKU: {product.sku}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight tracking-tight">
                  {name}
                </h1>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#cbe3b3] shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl sm:text-4xl font-black text-slate-950">
                      ¥{price?.toLocaleString()}
                    </span>
                    {isDiscounted && originalPrice > price && (
                      <span className="text-lg text-slate-400 line-through">
                        ¥{originalPrice?.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {taxAmount > 0
                      ? t("products.taxIncluded", { rate: taxRate })
                      : t("products.taxExcluded")}
                  </p>
                </div>

                {isDiscounted && discountPercent > 0 && (
                  <span className="px-3.5 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 text-xs font-black uppercase tracking-wider">
                    Save {discountPercent}%
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#cbe3b3]/70">
                  <Clock className="h-4 w-4 text-[#2d6a4f] shrink-0" />
                  <span className="text-xs font-bold text-slate-800">Quick 10m Prep</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#cbe3b3]/70">
                  <Flame className="h-4 w-4 text-[#2d6a4f] shrink-0" />
                  <span className="text-xs font-bold text-slate-800">Authentic Simmer</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#cbe3b3]/70 col-span-2 sm:col-span-1">
                  <Sparkles className="h-4 w-4 text-[#2d6a4f] shrink-0" />
                  <span className="text-xs font-bold text-slate-800">Chef Recipe</span>
                </div>
              </div>

              <div className="pt-2 pb-2">
                <div className="w-full sm:w-3/4 max-w-md">
                  <CartActions product={product} mode="detail" />
                </div>
              </div>

              {hasSpecs && (
                <div className="pt-2 border-t border-[#cbe3b3]/60">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#40632b] mb-3">
                    Specifications
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                    {product?.netWeightKg !== undefined && (
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#cbe3b3]/70">
                        <Scale className="h-4 w-4 text-[#2d6a4f] shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase font-bold">Weight</p>
                          <p className="text-xs font-extrabold text-slate-900">
                            {product.netWeightKg >= 1
                              ? `${product.netWeightKg} kg`
                              : `${product.netWeightKg * 1000} g`}
                          </p>
                        </div>
                      </div>
                    )}
                    {product?.caseQuantity !== undefined && (
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#cbe3b3]/70">
                        <Layers className="h-4 w-4 text-[#2d6a4f] shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase font-bold">Case Qty</p>
                          <p className="text-xs font-extrabold text-slate-900">
                            {product.caseQuantity}
                          </p>
                        </div>
                      </div>
                    )}
                    {product?.sellingUnit && (
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#cbe3b3]/70">
                        <Package className="h-4 w-4 text-[#2d6a4f] shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase font-bold">
                            Selling Unit
                          </p>
                          <p className="text-xs font-extrabold text-slate-900 capitalize">
                            {product.sellingUnit}
                          </p>
                        </div>
                      </div>
                    )}
                    {product?.productType && (
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#cbe3b3]/70">
                        <Info className="h-4 w-4 text-[#2d6a4f] shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase font-bold">Type</p>
                          <p className="text-xs font-extrabold text-slate-900 capitalize">
                            {product.productType}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {description && (
                <div className="pt-2 border-t border-[#cbe3b3]/60">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#40632b] mb-3">
                    {t("products.description") || "Product & Recipe Details"}
                  </h3>
                  <div
                    className="prose prose-sm max-w-none text-slate-700 leading-relaxed rounded-2xl bg-white/70 p-4 border border-[#cbe3b3]/60 shadow-xs"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {product?._id && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
          <ProductReviews productId={product._id} hasReviewed={product.hasReviewed} />
        </div>
      )}

      {product?._id && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
          <RelatedProducts productId={product._id} />
        </div>
      )}
    </main>
  );
}
