
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, DM_Sans } from "next/font/google";

import "./globals.css";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yourdomain.com"),
  title: {
    default: "VIVA | Live Better",
    template: "%s | VIVA",
  },
  description:
    "Discover quality products across electronics, fashion, home, beauty and more. Shop better and live better with VIVA.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable}`}>
        
<CartProvider>
  <WishlistProvider>
    <AnnouncementBar />
    <Header />
    <Navbar />

    {children}

    <Footer />
  </WishlistProvider>
</CartProvider>

      </body>
    </html>
  );
}
