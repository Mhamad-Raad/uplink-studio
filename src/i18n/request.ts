import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const value = await rootParams.locale();
    if (hasLocale(routing.locales, value)) locale = value;
    else notFound();
  }
  return {
    // -u-nu-latn: Western digits 0–9 in every ICU message (# in plurals too)
    locale: `${locale}-u-nu-latn`,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
