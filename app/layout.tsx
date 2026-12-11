import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { StoreProvider } from "@/context/StoreContext";
import { ScrollBar } from "@/components/ScrollBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { DemoCheckoutModal } from "@/components/DemoCheckoutModal";
import { ClinicalAdvisor } from "@/components/ClinicalAdvisor";
import { STORE } from "@/lib/store";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${STORE.name} — Perspirex Mongolia & Эрүүл мэндийн дэлгүүр`,
    template: `%s | ${STORE.name}`,
  },
  description: `${STORE.taglineMn} Утас: ${STORE.phone}.`,
  openGraph: {
    title: STORE.name,
    description: STORE.taglineMn,
    images: [{ url: STORE.logo }],
    type: "website",
  },
};

const THEME_INIT = `
(function() {
  try {
    var saved = localStorage.getItem('eruulmend-theme');
    var mode = (saved === 'day' || saved === 'night')
      ? saved
      : (new Date().getHours() >= 6 && new Date().getHours() < 19 ? 'day' : 'night');
    document.documentElement.dataset.theme = mode;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>
        <StoreProvider>
          <ScrollBar />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartDrawer />
          <QuickViewModal />
          <DemoCheckoutModal />
          <ClinicalAdvisor />
        </StoreProvider>
      </body>
    </html>
  );
}
