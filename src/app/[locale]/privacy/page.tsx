import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

const bodies = {
  ckb: () => import("@/content/privacy.ckb.mdx"),
  ar: () => import("@/content/privacy.ar.mdx"),
  en: () => import("@/content/privacy.en.mdx"),
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Privacy");
  return { title: `${t("title")} · Uplink Studio`, description: t("metaDescription") };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations("Privacy");
  const { default: Body } = await bodies[locale]();
  return (
    <main id="main" className="mx-auto max-w-[760px] px-(--gutter) pt-20 pb-25">
      <h1 className="headline text-[clamp(40px,6vw,72px)]">{t("title")}</h1>
      <div className="mt-6 [&>p:first-child]:text-xl">
        <Body />
      </div>
    </main>
  );
}
