import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");
  return (
    <main id="main" className="mx-auto max-w-content px-(--gutter) py-24">
      <p className="font-mono text-sm tracking-[3px] text-accent">UPLINK STUDIO</p>
      <h1 className="mt-4 text-[clamp(40px,6.6vw,100px)] leading-[1.05] font-bold">{t("hello")}</h1>
      <p className="mt-6 max-w-2xl text-xl text-text-2">{t("tagline")}</p>
      <div className="mt-10 flex gap-3" aria-hidden="true">
        {["bg-purple", "bg-accent", "bg-accent-deep", "bg-surface-2", "bg-live", "bg-warn"].map((c) => (
          <span key={c} className={`size-10 rounded-chip border border-line ${c}`} />
        ))}
      </div>
    </main>
  );
}
