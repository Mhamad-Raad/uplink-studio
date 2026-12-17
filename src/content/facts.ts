import type { Fact } from "@/lib/schemas";

export const facts: Fact[] = [
  {
    n: 3,
    title: { ckb: "زمان", ar: "لغات", en: "Languages" },
    text: {
      ckb: "کوردی · عەرەبی · ئینگلیزی",
      ar: "الكردية · العربية · الإنجليزية",
      en: "Kurdish · Arabic · English",
    },
  },
  {
    n: 3,
    title: { ckb: "شار", ar: "مدن", en: "Cities" },
    text: {
      ckb: "سلێمانی · هەولێر · بەغدا",
      ar: "السليمانية · أربيل · بغداد",
      en: "Slemani · Erbil · Baghdad",
    },
  },
  {
    n: 1,
    title: { ckb: "تیم بۆ هەموو کارێک", ar: "فريق لكل شيء", en: "Team for everything" },
    text: {
      ckb: "Software · Network · Marketing",
      ar: "Software · Network · Marketing",
      en: "Software · Network · Marketing",
    },
  },
];
