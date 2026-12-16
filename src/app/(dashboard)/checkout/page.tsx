"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { ShoppingBag } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { ROUTES } from "@/constants/routes";
import { Button } from "@/components/ui/button";
import { CommonError } from "@/components/ui/common-error";
import { CheckoutSkeleton } from "@/components/skeletons/CheckoutSkeleton";

import { useGetAddresses } from "@/services/address/address.hooks";
import { useGetCart } from "@/services/cart/cart.hooks";
import { useGetCheckoutSummary, useCreateOrder } from "@/services/order/order.hooks";
import { useGetPublicCoupons } from "@/services/coupon/coupon.hooks";
import { useGetGiftProducts } from "@/services/product/product.hooks";
import { useCustomerLoyaltyStatus } from "@/services/loyalty/loyalty.hooks";
import { useAuth } from "@/hooks/useAuth";
import { useOrderTracking } from "@/hooks/useOrderTracking";

import { CheckoutCartItems } from "@/components/checkout/CheckoutCartItems";
import { CheckoutAddressSelection } from "@/components/checkout/CheckoutAddressSelection";
import { CheckoutDeliverySelection } from "@/components/checkout/CheckoutDeliverySelection";
import { CheckoutGiftSelection } from "@/components/checkout/CheckoutGiftSelection";
import { CheckoutNotes } from "@/components/checkout/CheckoutNotes";
import { CheckoutPaymentMethod } from "@/components/checkout/CheckoutPaymentMethod";
import { CheckoutPriceBreakdown } from "@/components/checkout/CheckoutPriceBreakdown";
import { CheckoutWalletSelection } from "@/components/checkout/CheckoutWalletSelection";
import { CheckoutLoyaltyFreeDelivery } from "@/components/checkout/CheckoutLoyaltyFreeDelivery";
import { CheckoutBirthdayDiscount } from "@/components/checkout/CheckoutBirthdayDiscount";
import { CheckoutCouponSelection } from "@/components/checkout/CheckoutCouponSelection";
import { CheckoutStatusOverlay } from "@/components/checkout/CheckoutStatusOverlay";
import { CheckoutOverlayState, CheckoutStatus } from "@/types/checkout/checkout.types";
import { generateIdempotencyKey } from "@/utils/common/common.utils";
import { isProductOutOfStock } from "@/constants/product.constants";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("checkout");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { isAuthenticated, user } = useAuth();
  const { trackPurchase, prepareRedirectPurchase, trackRedirectPurchase, clearRedirectPurchase } =
    useOrderTracking();

  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");
  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState<string>("");
  const [selectedDeliverySlot, setSelectedDeliverySlot] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [appliedCoupon, setAppliedCoupon] = useState<string>("");
  const [applyWallet, setApplyWallet] = useState<boolean>(false);
  const [applyFreeDelivery, setApplyFreeDelivery] = useState<boolean>(false);
  const [applyBirthdayDiscount, setApplyBirthdayDiscount] = useState<boolean>(false);
  const [selectedGiftId, setSelectedGiftId] = useState<string>("");
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => generateIdempotencyKey());
  const [overlayState, setOverlayState] = useState<CheckoutOverlayState>(CheckoutStatus.IDLE);
  const [createdOrderId, setCreatedOrderId] = useState<string>("");
  const [dbOrderId, setDbOrderId] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [addressError, setAddressError] = useState(false);
  const [deliveryError, setDeliveryError] = useState(false);
  const [paymentError, setPaymentError] = useState(false);

  const handleSelectAddress = (id: string) => {
    setSelectedAddressId(id);
    setAddressError(false);
    setSelectedDeliveryDate("");
    setSelectedDeliverySlot("");
  };

  const handleSelectDate = (date: string) => {
    setSelectedDeliveryDate(date);
    if (date && selectedDeliverySlot) {
      setDeliveryError(false);
    }
  };

  const handleSelectSlot = (slot: string) => {
    setSelectedDeliverySlot(slot);
    if (selectedDeliveryDate && slot) {
      setDeliveryError(false);
    }
  };

  const handleSelectPaymentMethod = (method: string) => {
    setSelectedPaymentMethod(method);
    setPaymentError(false);
  };

  useEffect(() => {
    const status = searchParams?.get("status");
    const orderId = searchParams?.get("orderId");
    const id = searchParams?.get("id");
    const reason = searchParams?.get("reason");

    if (status === "success" && orderId) {
      setCreatedOrderId(orderId);
      if (id) {
        setDbOrderId(id);
      }
      setOverlayState(CheckoutStatus.SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success(t("orderPlaced") || "Order placed successfully!");

      trackRedirectPurchase(orderId);

      router.replace(ROUTES.CHECKOUT, { scroll: false });
    } else if (status === "cancelled") {
      clearRedirectPurchase();
      setErrorMessage(reason || t("orderFailed") || "Failed to place order.");
      setOverlayState(CheckoutStatus.FAILED);
      toast.error(reason || t("orderFailed") || "Failed to place order.");

      router.replace(ROUTES.CHECKOUT, { scroll: false });
    }
  }, [searchParams, queryClient, t, router]);

  const {
    data: cart,
    isLoading: cartLoading,
    isError: cartError,
    refetch: refetchCart,
  } = useGetCart();
  const {
    data: addresses = [],
    isLoading: addressesLoading,
    isError: addressesError,
    refetch: refetchAddresses,
  } = useGetAddresses();
  const {
    data: publicCoupons = [],
    isLoading: couponsLoading,
    refetch: refetchCoupons,
  } = useGetPublicCoupons();
  const { data: loyaltyStatus, isLoading: loyaltyLoading } =
    useCustomerLoyaltyStatus(isAuthenticated);
  const { data: gifts = [], isLoading: giftsLoading, refetch: refetchGifts } = useGetGiftProducts();

  const cartItemIds = cart?.items?.map((i: any) => i.productId).join(",") ?? "";
  useEffect(() => {
    if (cart) {
      refetchGifts();
      refetchCoupons();
    }
  }, [cartItemIds]);

  useEffect(() => {
    if (selectedGiftId && gifts?.length > 0) {
      const isStillAvailable = gifts?.some((g: any) => g?._id === selectedGiftId);
      if (!isStillAvailable) {
        setSelectedGiftId("");
      }
    } else if (selectedGiftId && gifts?.length === 0 && !giftsLoading) {
      setSelectedGiftId("");
    }
  }, [gifts, selectedGiftId, giftsLoading]);

  const createOrderMutation = useCreateOrder();

  const {
    data: summary,
    isLoading: summaryLoading,
    isFetching: summaryFetching,
    error: summaryError,
    refetch: refetchSummary,
  } = useGetCheckoutSummary({
    addressId: selectedAddressId || undefined,
    couponCode: appliedCoupon || undefined,
    applyWallet,
    applyFreeDelivery,
    applyBirthdayDiscount,
  });

  useEffect(() => {
    if (summary && summary?.totalAmount <= 0 && selectedPaymentMethod === "paypal") {
      setSelectedPaymentMethod("");
    }
  }, [summary, selectedPaymentMethod]);

  const handleApplyCoupon = (code: string) => {
    setAppliedCoupon(code);
    toast.success(t("couponApplied") || "Coupon code applied.");
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon("");
    toast.success(t("couponRemoved") || "Coupon code removed.");
  };

  const handlePlaceOrder = () => {
    let hasValidationError = false;

    if (!selectedAddressId) {
      setAddressError(true);
      toast.error(t("selectAddressRequired") || "Please select a shipping address");
      hasValidationError = true;
    }

    if (!selectedDeliveryDate) {
      setDeliveryError(true);
      toast.error(t("selectDeliveryDateRequired") || "Please select a delivery date");
      hasValidationError = true;
    } else if (!selectedDeliverySlot) {
      setDeliveryError(true);
      toast.error(t("selectDeliverySlotRequired") || "Please select a delivery time slot");
      hasValidationError = true;
    }

    if (!selectedPaymentMethod) {
      setPaymentError(true);
      toast.error(t("selectPaymentRequired") || "Please select a payment method");
      hasValidationError = true;
    }

    if (hasValidationError) {
      return;
    }

    if (summaryLoading) {
      toast.error(t("calculatingCharges") || "Calculating charges, please wait...");
      return;
    }

    setOverlayState(CheckoutStatus.PENDING);
    setErrorMessage("");

    createOrderMutation.mutate(
      {
        data: {
          addressId: selectedAddressId,
          paymentMethod: selectedPaymentMethod,
          couponCode: appliedCoupon || undefined,
          applyWallet,
          applyFreeDelivery,
          applyBirthdayDiscount,
          platform: "web",
          deliveryDate: selectedDeliveryDate,
          deliverySlot: selectedDeliverySlot,
          notes: notes || undefined,
          giftProductId: selectedGiftId || undefined,
        },
        idempotencyKey,
      },
      {
        onSuccess: (data: any) => {
          queryClient.invalidateQueries({ queryKey: ["cart"] });
          queryClient.invalidateQueries({ queryKey: ["profile"] });
          queryClient.invalidateQueries({ queryKey: ["products"] });
          queryClient.invalidateQueries({ queryKey: ["notifications"] });

          const selectedAddress = addresses?.find((a) => a?._id === selectedAddressId);
          const customerData = {
            email: user?.email,
            phone_number: selectedAddress?.phone || user?.mobileNumber,
          };

          if (data?.approvalUrl) {
            prepareRedirectPurchase(data, summary, cart?.items, customerData);
            window.location.replace(data?.approvalUrl);
          } else {
            trackPurchase(data, summary, cart?.items, customerData);
            setCreatedOrderId(data?.orderId || data?._id || "N/A");
            setDbOrderId(data?._id || "");
            setOverlayState(CheckoutStatus.SUCCESS);
            toast.success(t("orderPlaced") || "Order placed successfully!");
          }
        },
        onError: (err: any) => {
          const status = err?.response?.status;
          const errorCode = err?.response?.data?.meta?.code;

          const isInFlight = status === 409 && errorCode === "IDEMPOTENCY_KEY_IN_FLIGHT";

          if (!isInFlight) {
            setIdempotencyKey(generateIdempotencyKey());
          }

          const msg = err?.response?.data?.message || t("orderFailed") || "Failed to place order.";
          setErrorMessage(msg);
          setOverlayState(CheckoutStatus.FAILED);
          toast.error(msg);
        },
      },
    );
  };

  if (cartLoading || addressesLoading) {
    return <CheckoutSkeleton />;
  }

  if (cartError || addressesError) {
    const handleRetry = () => {
      refetchCart();
      refetchAddresses();
      if (selectedAddressId) {
        refetchSummary();
      }
    };
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <CommonError
          message="Failed to retrieve checkout details. Please try again."
          onRetry={handleRetry}
        />
      </div>
    );
  }

  const cartItems = cart?.items || [];
  const hasStatusParam = !!searchParams?.get("status");

  const hasInvalidCartItems = cartItems?.some((item: any) => isProductOutOfStock(item?.product));

  if (hasInvalidCartItems && !hasStatusParam && overlayState === CheckoutStatus.IDLE) {
    router.replace(ROUTES.CART);
    toast.error(
      tCommon("invalidCartItems") ||
        "Please remove out-of-stock or unavailable items from your cart.",
    );
    return null;
  }

  if (cartItems?.length === 0 && !hasStatusParam && overlayState === CheckoutStatus.IDLE) {
    return (
      <main className="relative z-10 min-h-[70vh] flex flex-col items-center justify-center bg-muted/30 px-6 text-center">
        <span className="text-5xl mb-4">📦</span>
        <h2 className="text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h2>
        <p className="text-muted-foreground max-w-sm mb-6">
          Add some delicious South Asian flavors to your cart before proceeding to checkout.
        </p>
        <Button asChild className="rounded-xl font-semibold shadow">
          <Link href={ROUTES.PRODUCTS()}>{tCommon("viewAll") || "View All Products"}</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="relative z-10 min-h-screen bg-muted/30 pb-16">
      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        <h1 className="text-2xl sm:text-3xl font-black text-foreground mb-6 sm:mb-8 flex items-center gap-2 tracking-tight">
          <ShoppingBag className="h-7 w-7 text-primary" />
          {t("checkout") || "Checkout"}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {/* Main Checkout Inputs Block */}
          <div className="lg:col-span-2 space-y-10">
            {/* A. Cart data confirmation */}
            <CheckoutCartItems />

            {/* B. Deliver Address Card Selector */}
            <CheckoutAddressSelection
              addresses={addresses}
              selectedAddressId={selectedAddressId}
              onSelectAddress={handleSelectAddress}
              hasError={addressError}
            />

            {/* C. Delivery Date & Slot Selector */}
            <CheckoutDeliverySelection
              selectedDate={selectedDeliveryDate}
              selectedSlot={selectedDeliverySlot}
              onSelectDate={handleSelectDate}
              onSelectSlot={handleSelectSlot}
              hasError={deliveryError}
              prefecture={addresses.find((a) => a?._id === selectedAddressId)?.prefecture}
              isAddressSelected={!!selectedAddressId}
            />

            {/* D. Order Notes */}
            <CheckoutNotes notes={notes} onChange={setNotes} />

            {/* C.1 Free Gift Selector */}
            <CheckoutGiftSelection
              gifts={gifts}
              selectedGiftId={selectedGiftId}
              onSelectGift={setSelectedGiftId}
              isLoading={giftsLoading}
            />
          </div>

          {/* Sticky Billing Sidebar Details */}
          <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24">
            <CheckoutPaymentMethod
              selectedPaymentMethod={selectedPaymentMethod}
              onSelectPaymentMethod={handleSelectPaymentMethod}
              hasError={paymentError}
              isZeroTotal={!!summary && summary?.totalAmount <= 0}
            />
            <CheckoutWalletSelection
              applyWallet={applyWallet}
              onToggleWallet={setApplyWallet}
              walletBalance={summary?.walletBalance || 0}
              maxWalletApplicable={summary?.maxWalletApplicable || 0}
              isAddressSelected={!!selectedAddressId}
            />
            <CheckoutBirthdayDiscount
              applyBirthdayDiscount={applyBirthdayDiscount}
              onToggleBirthdayDiscount={setApplyBirthdayDiscount}
              isEligible={summary?.isBirthdayDiscountEligible || false}
              isAddressSelected={!!selectedAddressId}
            />
            <CheckoutLoyaltyFreeDelivery
              applyFreeDelivery={applyFreeDelivery}
              onToggleFreeDelivery={setApplyFreeDelivery}
              loyaltyStatus={loyaltyStatus}
              isLoading={loyaltyLoading}
              isAddressSelected={!!selectedAddressId}
              hasShippingExpense={
                (summary?.shippingFee ?? 0) > 0 || (summary?.penaltyAmount ?? 0) > 0
              }
            />
            <CheckoutCouponSelection
              appliedCoupon={appliedCoupon}
              onApplyCoupon={handleApplyCoupon}
              onRemoveCoupon={handleRemoveCoupon}
              publicCoupons={publicCoupons}
              isAddressSelected={!!selectedAddressId}
            />
            <CheckoutPriceBreakdown
              summary={summary}
              summaryLoading={summaryLoading}
              summaryFetching={summaryFetching}
              appliedCoupon={appliedCoupon}
              isPlacingOrder={createOrderMutation.isPending}
              onPlaceOrder={handlePlaceOrder}
              isAddressSelected={!!selectedAddressId}
              cartSubtotal={cart?.subtotal || 0}
            />
          </div>
        </div>
      </div>

      <CheckoutStatusOverlay
        state={overlayState}
        orderId={createdOrderId}
        dbOrderId={dbOrderId}
        errorMessage={errorMessage}
      />
    </main>
  );
}
