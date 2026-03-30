import { Outfit, Dancing_Script } from "next/font/google";
import "./globals.css";
import ConvexClientProvider from "./components/ConvexProvider";
import { CartProvider } from "../context/CartContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Shakes Cake and More — Order Cakes, Pastries & Drinks Online",
  description: "Browse and order delicious cakes, pastries, yoghurt, juices, and snacks from Shakes Cake and More. Fast delivery in Nigeria via WhatsApp.",
  keywords: "cakes, pastries, bakery, order online, birthday cake",
  openGraph: {
    title: "Shakes Cake and More",
    description: "Freshly Baked with Love — Cakes, Pastries, Yoghurt & More",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} ${dancingScript.variable}`}>
      <head>
        <link rel="icon" href="/default-logo.svg" type="image/svg+xml" />
      </head>
      <body>
        <ConvexClientProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
