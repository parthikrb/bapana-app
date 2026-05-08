import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bapana — AI Travel Planning",
  description: "Itinerary, expenses, logistics. All in one.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
