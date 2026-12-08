import type { Step } from "@/lib/schemas";

export const steps = [
  {
    n: "01",
    title: { ckb: "گوێ دەگرین", ar: "نستمع", en: "We listen" },
    text: {
      ckb: "سەردانی کارەکەت دەکەین و دەبینین بە ڕاستی چۆن کار دەکەیت.",
      ar: "نزور عملك ونرى كيف تعمل فعلاً.",
      en: "We visit your business and see how you really work.",
    },
  },
  {
    n: "02",
    title: { ckb: "دیزاین دەکەین", ar: "نصمم", en: "We design" },
    text: {
      ckb: "پێش هەر کۆدێک، شاشەکان لەگەڵ خۆت پلان دەکەین.",
      ar: "نخطط الشاشات معك قبل كتابة أي كود.",
      en: "We plan the screens with you, before any code.",
    },
  },
  {
    n: "03",
    title: { ckb: "دروست دەکەین", ar: "نبني", en: "We build" },
    text: {
      ckb: "هەموو هەفتەیەک پێشکەوتنەکە دەبینیت. هیچ سەرسوڕمانێک نییە.",
      ar: "ترى التقدم كل أسبوع. بلا مفاجآت.",
      en: "You see progress every week. No surprises.",
    },
  },
  {
    n: "04",
    title: { ckb: "پەیوەستی دەکەین", ar: "نربط", en: "We connect" },
    text: {
      ckb: "تۆڕ و ئامێرەکان دادەمەزرێنین و تیمەکەت فێر دەکەین.",
      ar: "نركّب الشبكة والأجهزة وندرّب فريقك.",
      en: "We set up the network and devices, and train your team.",
    },
  },
] satisfies Step[];
