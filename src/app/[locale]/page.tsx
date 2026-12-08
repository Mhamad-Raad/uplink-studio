import type { Locale } from "@/i18n/routing";
import { Hero } from "@/components/sections/Hero";
import { Tickers } from "@/components/sections/Tickers";
import { KineticText } from "@/components/sections/KineticText";
import { Solutions } from "@/components/sections/Solutions";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";
import { Facts } from "@/components/sections/Facts";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  return (
    <main id="main">
      <Hero locale={locale} />
      <Tickers />
      <KineticText />
      <Solutions locale={locale} />
      <Process locale={locale} />
      <Work locale={locale} />
      <Facts locale={locale} />
    </main>
  );
}
