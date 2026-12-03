import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Christmas Festive Sale | Sartaj Foods Japan",
  description:
    "Celebrate Christmas with exclusive festive deals on authentic Indian sweets, snacks, spices, and ready-to-cook favorites at Sartaj Foods Japan.",
};

export default function ChristmasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
