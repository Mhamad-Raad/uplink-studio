import type { Metadata } from "next";
import { languages } from "@/i18n/languages";
import { LogoMark } from "@/components/layout/Logo";

export const metadata: Metadata = { title: "Uplink Studio" };

export default function LanguagePage() {
  return (
    <main className="grid min-h-dvh place-items-center p-8">
      <div className="flex flex-col items-center gap-10">
        <LogoMark size={72} gap={6} />
        <ul className="flex flex-wrap justify-center gap-3 text-xl">
          {languages.map((l) => (
            <li key={l.locale}>
              <a
                href={`/${l.locale}`}
                lang={l.locale}
                hrefLang={l.hrefLang}
                className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-6 no-underline hover:border-accent"
              >
                {l.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
