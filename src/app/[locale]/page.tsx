import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { formatDate, formatNumber } from "@/lib/format";
import type { Locale } from "@/i18n/routing";
import Picker from "@/components/Picker";

export default async function Page({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations("Picker");
  return (
    <main className="p-8 space-y-6">
      <Body locale={locale} />
      <Picker labels={{ a: t("a"), b: t("b"), toggle: t("toggle") }} />
      <div className="cf-turnstile" data-sitekey="1x00000000000000000000AA" data-callback="onTurnstile" />
      <p id="ts-status">turnstile: waiting</p>
      <script
        dangerouslySetInnerHTML={{
          __html: "window.onTurnstile=function(){document.getElementById('ts-status').textContent='turnstile: ok'}",
        }}
      />
      <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
    </main>
  );
}

function Body({ locale }: { locale: Locale }) {
  const t = useTranslations("Spike");
  const d = new Date(Date.UTC(2026, 11, 8, 9));
  return (
    <>
      <h1 className="text-5xl font-bold">{t("title")}</h1>
      <p data-test="date">{formatDate(locale, d)}</p>
      <p data-test="number">{formatNumber(locale, 1234567.5)}</p>
      <ul data-test="plurals">
        {[0, 1, 2, 5, 11, 100].map((n) => (
          <li key={n}>{t("projects", { count: n })}</li>
        ))}
      </ul>
      <p data-test="letters" className="text-4xl leading-relaxed">{t("letters")}</p>
    </>
  );
}
