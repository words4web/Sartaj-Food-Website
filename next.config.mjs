import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/routing.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    "192.168.1.5",
    "192.168.1.5:3000",
    "sartajfoods.local",
    "sartajfoods.local:3000",
    "rtc.sartajfoods.local",
    "rtc.sartajfoods.local:3002",
  ],
};

export default withNextIntl(nextConfig);
