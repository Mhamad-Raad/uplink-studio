import type { Fact } from "@/lib/schemas";

export const facts = [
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
    n: 2,
    title: { ckb: "شار", ar: "مدن", en: "Cities" },
    text: { ckb: "سلێمانی · هەولێر", ar: "السليمانية · أربيل", en: "Slemani · Erbil" },
  },
  {
    n: 1,
    title: { ckb: "تیم بۆ هەموو شتێک", ar: "فريق واحد لكل شيء", en: "Team for everything" },
    text: {
      ckb: "سۆفتوێر · تۆڕ · کامێرا",
      ar: "برمجيات · شبكات · كاميرات",
      en: "Software · Network · Cameras",
    },
  },
] satisfies Fact[];
