import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations("Footer");
  return (
    <footer className="border-t border-[#24222c]">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-4 px-(--gutter) pt-7 pb-20 font-mono text-sm text-text-4">
        <span>{t("rights", { year: String(new Date().getFullYear()) })}</span>
        <span>{t("tagline")}</span>
        <span className="flex flex-wrap items-center gap-x-6">
          <a
            href={`/${locale}/privacy`}
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-text"
          >
            {t("privacy")}
          </a>
        </span>
      </div>
    </footer>
  );
}
