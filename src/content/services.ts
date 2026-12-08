import type { Service } from "@/lib/schemas";

export const services = [
  {
    n: "01",
    group: "build",
    title: { ckb: "سیستەمی تایبەت بە کارەکەت", ar: "أنظمة أعمال مخصصة", en: "Custom business systems" },
    text: {
      ckb: "بۆ شێوازی کاری تۆ دروستکراوە: کۆگا، فرۆشتن، داواکاری، کارمەندان.",
      ar: "مصممة لطريقة عملك: المخزون، المبيعات، الطلبات، الموظفون.",
      en: "Made for how your business works: stock, sales, orders, staff.",
    },
  },
  {
    n: "02",
    group: "build",
    title: { ckb: "ماڵپەڕ", ar: "مواقع إلكترونية", en: "Websites" },
    text: {
      ckb: "ماڵپەڕی خێرا بە کوردی، عەرەبی و ئینگلیزی.",
      ar: "مواقع سريعة بالكردية والعربية والإنجليزية.",
      en: "Fast sites in Kurdish, Arabic and English.",
    },
  },
  {
    n: "03",
    group: "build",
    title: { ckb: "ئەپی مۆبایل و کۆمپیوتەر", ar: "تطبيقات الجوال والكمبيوتر", en: "Mobile & desktop apps" },
    text: {
      ckb: "ئەپ بۆ کڕیارەکانت یان بۆ تیمەکەت.",
      ar: "تطبيقات لعملائك أو لفريقك.",
      en: "Apps for your customers or your team.",
    },
  },
  {
    n: "04",
    group: "build",
    title: { ckb: "گەشتی مەجازی 360°", ar: "جولات افتراضية 360°", en: "360° virtual tours" },
    text: {
      ckb: "با کڕیاران بە ئۆنلاین بە ناو شوێنەکەتدا بگەڕێن.",
      ar: "دع العملاء يتجولون في مكانك عبر الإنترنت.",
      en: "Let customers walk through your place online.",
    },
  },
  {
    n: "05",
    group: "connect",
    title: { ckb: "تۆڕ و وای-فای", ar: "الشبكات والواي فاي", en: "Networking & Wi-Fi" },
    text: {
      ckb: "ئینتەرنێتی بەهێز و پارێزراو لە هەموو بیناکەتدا.",
      ar: "إنترنت قوي وآمن في كل أنحاء مبناك.",
      en: "Strong, safe internet across your building.",
    },
  },
  {
    n: "06",
    group: "connect",
    title: { ckb: "کامێرا و ئاسایش", ar: "كاميرات المراقبة والأمن", en: "CCTV & security" },
    text: {
      ckb: "کامێرا کە لە مۆبایلەکەتەوە دەیانبینیت.",
      ar: "كاميرات تشاهدها من هاتفك.",
      en: "Cameras you can watch from your phone.",
    },
  },
  {
    n: "07",
    group: "connect",
    title: { ckb: "پشتگیری", ar: "الدعم", en: "Support" },
    text: {
      ckb: "[PLACEHOLDER: owner to confirm the support offer]",
      ar: "[PLACEHOLDER: owner to confirm the support offer]",
      en: "We stay with you after launch. [PLACEHOLDER: owner to confirm the support offer]",
    },
  },
] satisfies Service[];
