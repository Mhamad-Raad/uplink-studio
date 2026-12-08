import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ckb", "ar", "en"],
  defaultLocale: "ckb",
  localePrefix: "always",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export const dirOf = (locale: Locale) => (locale === "en" ? "ltr" : "rtl");
