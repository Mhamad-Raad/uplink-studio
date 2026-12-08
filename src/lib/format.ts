import type { Locale } from "@/i18n/routing";

/** Always Western digits (0–9), also in Kurdish and Arabic. */
export const intlLocale = (locale: Locale) => `${locale}-u-nu-latn`;

export const formatNumber = (locale: Locale, n: number, o?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(intlLocale(locale), o).format(n);

export const formatDate = (locale: Locale, d: Date, o: Intl.DateTimeFormatOptions = { dateStyle: "long" }) =>
  new Intl.DateTimeFormat(intlLocale(locale), { timeZone: "Asia/Baghdad", ...o }).format(d);
