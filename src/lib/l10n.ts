import type { Locale } from "@/i18n/routing";
import type { L10n } from "@/lib/schemas";

/** Picks the visitor's language from a content field. */
export const pick = (text: L10n, locale: Locale) => text[locale];
