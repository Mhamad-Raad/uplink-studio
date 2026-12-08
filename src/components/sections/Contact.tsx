import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { site } from "@/content/site";
import { pick } from "@/lib/l10n";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { ContactForm } from "./ContactForm";

/** Shows +9647501234567 as +964 750 123 4567. */
const prettyPhone = (e164: string) => e164.replace(/^\+964(\d{3})(\d{3})(\d{4})$/, "+964 $1 $2 $3");

export async function Contact({ locale }: { locale: Locale }) {
  const t = await getTranslations("Contact");
  return (
    <section id="contact" className="mx-auto max-w-content px-(--gutter) pt-28 pb-25 text-center">
      <h2 data-reveal="" className="headline text-[clamp(48px,7vw,104px)]">
        {t("title1")}
        <br />
        <em className="text-accent">{t("title2")}</em>
      </h2>
      <p className="mx-auto mt-6 max-w-[560px] text-xl text-text-2">{t("lead")}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3.5">
        <WhatsAppButton source="contact" message={t("whatsappMessage")} size="xl" className="glow-ring">
          {t("whatsapp")}
        </WhatsAppButton>
        <CallButton source="contact" size="xl">
          {t("call")}
        </CallButton>
      </div>
      <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 font-mono text-base text-text-3">
        {/* [PLACEHOLDER: real phone and email live in site.ts] */}
        <li dir="ltr">{prettyPhone(site.phone)}</li>
        <li>{site.email}</li>
        <li>{site.cities.map((c) => pick(c, locale)).join(" · ")}</li>
      </ul>
      <ContactForm locale={locale} />
    </section>
  );
}
