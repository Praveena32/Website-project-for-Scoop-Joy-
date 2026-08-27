import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { ConfettiEffect } from "@/components/ConfettiEffect";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "Scoop & Joy | Artisan Ice Cream & Parlour",
  description:
    "Handcrafted artisan scoops, 360-degree menu, custom sundae studio, and table reservations in Colombo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${nunito.variable} font-sans`}>
        <CartProvider>
          {children}
          <WhatsAppFloatingButton />
          <ConfettiEffect />
        </CartProvider>
      </body>
    </html>
  );
}
