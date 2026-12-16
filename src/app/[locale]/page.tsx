import type { Locale } from "@/i18n/routing";
import { Hero } from "@/components/sections/Hero";
import { Tickers } from "@/components/sections/Tickers";
import { Tools } from "@/components/sections/Tools";
import { Quotes } from "@/components/sections/Quotes";
import { Faq } from "@/components/sections/Faq";
import { KineticText } from "@/components/sections/KineticText";
import { Solutions } from "@/components/sections/Solutions";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";
import { Facts } from "@/components/sections/Facts";
import { Services } from "@/components/sections/Services";
import { BigWordmark } from "@/components/sections/BigWordmark";
import { Contact } from "@/components/sections/Contact";
import { Intro } from "@/components/motion/Intro";
import { businessJsonLd, jsonLd } from "@/lib/structured-data";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessJsonLd(locale)) }}
      />
      <Intro />
      <main id="main">
        <Hero locale={locale} />
        <Tickers />
        <KineticText />
        <Solutions locale={locale} />
        <Process locale={locale} />
        <Work locale={locale} />
        <Quotes locale={locale} />
        <Facts locale={locale} />
        <Services locale={locale} />
        <Tools locale={locale} />
        <Faq locale={locale} />
        <BigWordmark />
        <Contact locale={locale} />
      </main>
    </>
  );
}
