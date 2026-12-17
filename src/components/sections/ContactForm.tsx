import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { industries } from "@/content/industries";
import { site } from "@/content/site";
import { pick } from "@/lib/l10n";
import { ContactFormClient, type FormLabels } from "./ContactFormClient";

/** Server part: translated labels and option lists, passed as plain props (no next-intl in the browser). */
export async function ContactForm({ locale }: { locale: Locale }) {
  const t = await getTranslations("Form");
  const keys = [
    "title",
    "name",
    "phone",
    "phoneHint",
    "email",
    "business",
    "choose",
    "need",
    "needHint",
    "city",
    "optional",
    "cityOther",
    "cityWhich",
    "submit",
    "sending",
    "sentTitle",
    "sentLead",
    "failedTitle",
    "failedLead",
    "failedCta",
    "phoneInvalid",
    "honeypot",
  ] as const;
  const labels = Object.fromEntries(keys.map((k) => [k, t(k)])) as FormLabels;
  return (
    <ContactFormClient
      locale={locale}
      labels={labels}
      // Raw template: the client fills {name} and {need} itself.
      fallbackTemplate={t.raw("fallbackMessage") as string}
      whatsapp={site.whatsapp}
      businesses={industries.map((i) => ({ value: i.id, label: pick(i.label, locale) }))}
      cities={[
        ...site.cities.map((c) => ({ value: c.en.toLowerCase(), label: pick(c, locale) })),
        { value: "other", label: t("cityOther") },
      ]}
    />
  );
}
