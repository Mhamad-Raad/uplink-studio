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
    n: 1,
    title: { ckb: "شار", ar: "مدينة", en: "City" },
    text: { ckb: "سلێمانی", ar: "السليمانية", en: "Slemani" },
  },
  {
    n: 1,
    title: { ckb: "تیم بۆ هەموو شتێک", ar: "فريق واحد لكل شيء", en: "Team for everything" },
    text: {
      ckb: "سۆفتوێر · تۆڕ · مارکێتینگ",
      ar: "برمجيات · شبكات · تسويق",
      en: "Software · Network · Marketing",
    },
  },
];
