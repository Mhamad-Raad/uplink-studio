import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Hero");
  return (
    <main id="main" className="mx-auto max-w-content px-(--gutter) py-24">
      <p className="font-mono text-sm tracking-[3px] text-accent">{t("eyebrow")}</p>
      <h1 className="mt-4 text-[clamp(40px,6.6vw,100px)] leading-[1.05] font-bold">{t("line1")}</h1>
    </main>
  );
}
