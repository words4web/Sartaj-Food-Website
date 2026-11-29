export const STORE_MODE = {
  MAIN: "main",
  RTC: "rtc",
} as const;

export type StoreMode = (typeof STORE_MODE)[keyof typeof STORE_MODE];

export const getStoreMode = (): StoreMode => {
  return (process.env.NEXT_PUBLIC_STORE_MODE as StoreMode) || STORE_MODE.MAIN;
};

export const isRtcStore = (): boolean => {
  return getStoreMode() === STORE_MODE.RTC;
};

export const isMainStore = (): boolean => {
  return !isRtcStore();
};

export function useStore() {
  const storeMode = getStoreMode();
  const isRtc = storeMode === STORE_MODE.RTC;
  const isMain = !isRtc;

  return {
    storeMode,
    isRtc,
    isMain,
  };
}
