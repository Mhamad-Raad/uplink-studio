import { JetBrains_Mono, Space_Grotesk, Vazirmatn } from "next/font/google";

// Self-hosted by next/font. Not preloaded: each page downloads only the faces it renders
// (Vazirmatn on ckb/ar, Space Grotesk on en, via tokens.css), so nothing is fetched for nothing.
export const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
  preload: false,
});

export const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-grotesk",
  display: "swap",
  preload: false,
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

export const fontVariables = `${vazirmatn.variable} ${grotesk.variable} ${jetbrains.variable}`;
