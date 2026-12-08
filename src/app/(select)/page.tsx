import type { Metadata } from "next";

export const metadata: Metadata = { title: "Uplink Studio" };

// Language names are shown in their own language on purpose (not translated).
const languages = [
  { href: "/ckb", lang: "ckb", label: "کوردی" },
  { href: "/ar", lang: "ar", label: "عربي" },
  { href: "/en", lang: "en", label: "English" },
] as const;

export default function LanguagePage() {
  return (
    <main className="grid min-h-dvh place-items-center p-8">
      <ul className="flex gap-6 text-2xl">
        {languages.map((l) => (
          <li key={l.lang}>
            <a href={l.href} lang={l.lang} hrefLang={l.lang === "ckb" ? "ku" : l.lang}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
