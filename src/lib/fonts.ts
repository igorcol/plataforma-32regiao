import { Archivo, Inter } from "next/font/google";

// Display: títulos, wordmark, números do countdown
export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

// Corpo/UI
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});