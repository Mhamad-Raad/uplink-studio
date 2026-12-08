import type { Locale } from "@/i18n/routing";
import { Hero } from "@/components/sections/Hero";
import { Tickers } from "@/components/sections/Tickers";
import { KineticText } from "@/components/sections/KineticText";
import { Solutions } from "@/components/sections/Solutions";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  return (
    <main id="main">
      <Hero locale={locale} />
      <Tickers />
      <KineticText />
      <Solutions locale={locale} />
    </main>
  );
}
