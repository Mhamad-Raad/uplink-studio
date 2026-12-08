import type { Locale } from "./routing";

/** Language names in their own language (never translated). */
export const languages: { locale: Locale; short: string; name: string; hrefLang: string }[] = [
  { locale: "ckb", short: "کوردی", name: "کوردی", hrefLang: "ku" },
  { locale: "ar", short: "عربي", name: "عربي", hrefLang: "ar" },
  { locale: "en", short: "EN", name: "English", hrefLang: "en" },
];

/** localStorage key for a manual language choice (no cookies). */
export const LANG_KEY = "uplink-lang";

/** Same page in another language: /ckb/work/x → /ar/work/x. */
export function switchPath(pathname: string, to: Locale): string {
  const rest = pathname.replace(/^\/(ckb|ar|en)(?=\/|$)/, "");
  return `/${to}${rest === "/" ? "" : rest}`;
}
