import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");
  return (
    <main id="main" className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-5xl font-bold">{t("hello")}</h1>
      <p className="mt-4 text-lg">{t("tagline")}</p>
    </main>
  );
}
