import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { ArrowIcon } from "@/components/ui/icons";

// Emitted as /<locale>/404.html. Cloudflare Pages serves the nearest 404.html for unknown paths.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NotFound");
  return { title: t("metaTitle"), robots: { index: false }, alternates: null, openGraph: null };
}

export default async function NotFoundPage({ params }: PageProps<"/[locale]/404">) {
  const { locale } = await params;
  const t = await getTranslations("NotFound");
  const c = await getTranslations("Common");
  return (
    <main
      id="main"
      className="mx-auto grid min-h-[70vh] max-w-content place-content-center px-(--gutter) py-24 text-center"
    >
      <p className="font-mono text-[clamp(80px,14vw,180px)] leading-none font-bold text-accent" dir="ltr">
        404
      </p>
      <h1 className="mt-6 text-[clamp(32px,4vw,56px)] leading-tight font-bold">{t("title")}</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-text-2">{t("lead")}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3.5">
        <WhatsAppButton source="not-found" message={t("whatsappMessage")}>
          {c("whatsapp")}
        </WhatsAppButton>
        <a
          href={`/${locale}`}
          className="inline-flex min-h-15 items-center gap-2.5 rounded-full border border-line-strong px-7 text-lg font-medium no-underline hover:border-accent"
        >
          {c("back")}
          <ArrowIcon />
        </a>
      </div>
    </main>
  );
}
