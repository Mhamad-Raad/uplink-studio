import type { Quote } from "@/lib/schemas";

/** Real client feedback, as the owner reported it (2026-12-16). Anonymous: no client names. Max 5. */
export const quotes: Quote[] = [
  {
    text: {
      ckb: "ئەوەی زۆرمان پێ خۆش بوو بەدواداچوونەکانیان بوو. بەردەوام ئاگایان لێمان بوو.",
      ar: "أكثر ما أعجبنا هو المتابعة. كانوا يتواصلون معنا باستمرار.",
      en: "What we loved most was the follow-up. They kept checking in with us.",
    },
    who: { ckb: "کڕیار · سلێمانی", ar: "عميل · السليمانية", en: "Client · Slemani" },
  },
  {
    text: {
      ckb: "توانیمان هەموو وردەکارییەک بەو شێوەیە دابنێین کە خۆمان دەمانویست.",
      ar: "استطعنا تفصيل كل شيء كما أردنا بالضبط.",
      en: "We could tailor every single detail to exactly what we wanted.",
    },
    who: { ckb: "کڕیار · سلێمانی", ar: "عميل · السليمانية", en: "Client · Slemani" },
  },
];
