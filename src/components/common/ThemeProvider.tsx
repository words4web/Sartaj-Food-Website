"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyTheme, getStoredTheme, themes, type Theme } from "@/lib/themes";
import { setTheme } from "@/lib/store/localeSlice";
import { RootState } from "@/lib/store";
import { ParticleCanvas } from "./ParticleCanvas";
import { ParticleType } from "@/types/common.types";
import { useGetActiveTheme } from "@/services/theme/theme.hooks";
import { useStore } from "@/hooks/useStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const { isRtc } = useStore();
  const currentTheme = useSelector((state: RootState) => state.locale.theme);

  useEffect(() => {
    const saved = getStoredTheme();
    applyTheme(saved);
    dispatch(setTheme(saved as Theme));
  }, [dispatch]);

  // Only calls backend active theme API on Main store (disabled on RTC via hook)
  useGetActiveTheme();

  useEffect(() => {
    applyTheme(isRtc ? "rtc" : currentTheme);
  }, [currentTheme, isRtc]);

  const particleType: ParticleType = isRtc
    ? "none"
    : ((themes[currentTheme]?.particles?.type as ParticleType) ?? "none");

  return (
    <>
      <ParticleCanvas type={particleType} />
      {children}
    </>
  );
}
