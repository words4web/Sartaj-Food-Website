"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { RtcVideoHero } from "@/components/home/RtcVideoHero";
import { ThemedProductZone } from "@/components/home/ThemedProductZone";
import { useGetAppConfig } from "@/services/config/config.hooks";
import { useTranslations } from "next-intl";
import { useStore } from "@/hooks/useStore";

export default function HomePage() {
  const { isRtc } = useStore();
  const t = useTranslations();
  const { data: appConfig } = useGetAppConfig();
  const [cachedConfig, setCachedConfig] = useState<{
    freeDeliveryThreshold?: number;
    frozenWeightThreshold?: number;
  }>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("app_config_thresholds");
      if (stored) {
        try {
          setCachedConfig(JSON.parse(stored));
        } catch (e) {
          console.error("Failed to parse cached config", e);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (
      appConfig?.freeDeliveryThreshold !== undefined &&
      appConfig?.frozenWeightThreshold !== undefined
    ) {
      const configToStore = {
        freeDeliveryThreshold: appConfig.freeDeliveryThreshold,
        frozenWeightThreshold: appConfig.frozenWeightThreshold,
      };
      localStorage.setItem("app_config_thresholds", JSON.stringify(configToStore));
      setCachedConfig(configToStore);
    }
  }, [appConfig]);

  const threshold = appConfig?.freeDeliveryThreshold ?? cachedConfig?.freeDeliveryThreshold;
  const frozenThreshold = appConfig?.frozenWeightThreshold ?? cachedConfig?.frozenWeightThreshold;
  let marqueeText = "✨ Free delivery options available! Secure your delivery slots early. ✨";

  if (threshold !== undefined && frozenThreshold !== undefined) {
    const isFrozenFree = frozenThreshold === 0;
    const isDryFree = threshold <= 1;
    if (isFrozenFree && isDryFree) {
      marqueeText = t("common.freeAllMsg");
    } else if (isFrozenFree) {
      marqueeText = t("common.freeFrozenMsgOnly", {
        dryAmount: threshold?.toLocaleString(),
      });
    } else if (isDryFree) {
      marqueeText = t("common.freeDryMsgOnly", {
        frozenWeight: frozenThreshold?.toString(),
      });
    } else {
      marqueeText = t("common.freeDeliveryMsg", {
        dryAmount: threshold?.toLocaleString(),
        frozenWeight: frozenThreshold?.toString(),
      });
    }
  }

  return (
    <main className="min-h-screen bg-card">
      {/* On RTC, render fullscreen Video Hero (no banner API call); on Main, render banner HeroSection */}
      {isRtc ? <RtcVideoHero /> : <HeroSection />}

      {/* Free delivery threshold notification marquee */}
      <div className="w-full bg-primary text-primary-foreground py-2 overflow-hidden border-y border-primary/20 text-sm sm:text-base font-black uppercase tracking-wider select-none">
        <div className="flex animate-marquee-slow gap-12">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <ThemedProductZone />
    </main>
  );
}
