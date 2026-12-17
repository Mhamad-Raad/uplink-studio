import type { Step } from "@/lib/schemas";

export const steps: Step[] = [
  {
    n: "01",
    title: { ckb: "گوێت لێ دەگرین", ar: "نسمعك", en: "We listen" },
    text: {
      ckb: "دێینە لات و دەبینین ئیشەکەت بەڕاستی چۆن دەڕوات.",
      ar: "نزورك ونشوف كيف يمشي شغلك على أرض الواقع.",
      en: "We visit your business and see how you really work.",
    },
  },
  {
    n: "02",
    title: { ckb: "دیزاینی دەکەین", ar: "نصمّم", en: "We design" },
    text: {
      ckb: "پێش ئەوەی دەست بە کۆد بکەین، پێکەوە بڕیار دەدەین شاشەکان چۆن بن.",
      ar: "نتفق معك على شكل الشاشات قبل أن نكتب أي كود.",
      en: "We plan the screens with you, before any code.",
    },
  },
  {
    n: "03",
    title: { ckb: "دروستی دەکەین", ar: "نبني", en: "We build" },
    text: {
      ckb: "هەموو هەفتەیەک دەبینیت گەیشتووینەتە کوێ.",
      ar: "كل أسبوع تشوف إلى أين وصلنا، بلا مفاجآت.",
      en: "You see progress every week. No surprises.",
    },
  },
  {
    n: "04",
    title: { ckb: "دایدەنێین", ar: "نركّب ونشغّل", en: "We connect" },
    text: {
      ckb: "نێتۆرک و ئامێرەکان دادەنێین و ستافەکەت فێری بەکارهێنانی دەکەین.",
      ar: "نركّب الشبكة والأجهزة ونعلّم فريقك كيف يستخدمها.",
      en: "We set up the network and devices, and train your team.",
    },
  },
];
