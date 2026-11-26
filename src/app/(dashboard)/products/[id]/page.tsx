"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { ProductDetailSkeleton } from "@/components/skeletons/ProductDetailSkeleton";
import { CommonError } from "@/components/ui/common-error";
import { useGetProductById } from "@/services/product/product.hooks";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { ProductReviews } from "@/components/product/ProductReviews";
import { isProductOutOfStock } from "@/constants/product.constants";
import { getLocalizedValue } from "@/utils/product/product.utils";
import { useStore } from "@/hooks/useStore";
import { RtcProductDetail } from "@/components/product/RtcProductDetail";

export default function ProductDetailPage() {
  const { isRtc } = useStore();
  const params = useParams();
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();

  const id = params.id as string;

  const [activeImage, setActiveImage] = useState<string>("");

  const { data: product, isLoading, isError, refetch } = useGetProductById(id);

  useEffect(() => {
    const firstImage = product?.images?.[0] || product?.image;
    setActiveImage(firstImage || "");
  }, [product, id]);

  if (isLoading) return <ProductDetailSkeleton />;

  if (isError || !product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16">
        <CommonError
          onRetry={refetch}
          message={t("products.loadError") || "Could not load product details. Please try again."}
        />
      </div>
    );
  }

  // Derived values
  const name = getLocalizedValue(product?.name, locale);
  const description = getLocalizedValue(product?.description, locale);
  const manufacturerName =
    typeof product?.manufacturer === "object" ? product?.manufacturer?.name : product?.manufacturer;

  const price = product?.unitPrice ?? product?.price ?? 0;
  const originalPrice = product?.originalPrice ?? price;
  const isDiscounted = product?.isDiscounted || originalPrice > price;
  const discountPercent = product?.discountPercent || product?.discountPercentage || 0;
  const isOutOfStock = isProductOutOfStock(product);

  if (isRtc) {
    return (
      <RtcProductDetail
        product={product}
        name={typeof name === "string" ? name : ""}
        description={typeof description === "string" ? description : ""}
        manufacturerName={manufacturerName}
        price={price}
        originalPrice={originalPrice}
        isDiscounted={isDiscounted}
        discountPercent={discountPercent}
        isOutOfStock={isOutOfStock}
      />
    );
  }

  return (
    <main className="relative z-10 min-h-screen bg-muted/30 pb-16">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2.5 px-4 py-2 text-base font-bold text-foreground bg-card hover:bg-accent border border-border rounded-full mb-6 transition-all duration-200 shadow-sm cursor-pointer hover:shadow hover:-translate-x-0.5"
        >
          <ArrowLeft className="h-5 w-5 stroke-[2.5]" />
          <span>{t("common.back")}</span>
        </button>
      </div>

      {/* Main product display */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-card rounded-2xl border border-border shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 p-4 sm:p-6 lg:p-8 relative">
          {/* Left: Image Gallery */}
          <div className="md:sticky md:top-40 md:self-start z-1">
            <ProductImageGallery
              product={product}
              name={name}
              activeImage={activeImage}
              onSetActiveImage={setActiveImage}
            />
          </div>

          {/* Right: Info + Actions */}
          <div className="flex flex-col justify-between gap-6">
            <ProductInfo
              product={product}
              name={name}
              description={description}
              manufacturerName={manufacturerName}
              price={price}
              originalPrice={originalPrice}
              isDiscounted={isDiscounted}
              discountPercent={discountPercent}
              isOutOfStock={isOutOfStock}
            />

            {/* Product Specs */}
            <div className="space-y-4">
              <ProductSpecs product={product} />
            </div>
          </div>
        </div>
      </div>

      {/* Product Reviews */}
      <ProductReviews productId={product?._id} hasReviewed={product?.hasReviewed} />

      {/* Related Products */}
      <RelatedProducts productId={product?._id} />
    </main>
  );
}
