import type { Project } from "@/lib/schemas";

export const projects = [
  {
    slug: "jiyan-water-factory",
    // [PLACEHOLDER: written permission from Jiyan Water Factory to be named; otherwise "anonymous"]
    permission: "named",
    client: { ckb: "کارگەی ئاوی ژیان", ar: "مصنع مياه جيان", en: "Jiyan Water Factory" },
    label: { ckb: "کارگە", ar: "مصنع", en: "Factory" },
    tag: { ckb: "تایبەت", ar: "مخصص", en: "Tailored" },
    industry: "factory",
    kind: "software",
    headlineNumber: { ckb: "×2", ar: "×2", en: "×2" },
    summary: {
      ckb: "دوو سیستەم کە لە دەوری کاری ڕۆژانەی کارگەکە دروستکران: [PLACEHOLDER: what they do]",
      ar: "نظامان بُنيا حول طريقة عمل المصنع اليومية: [PLACEHOLDER: what they do]",
      en: "Two systems built around how the factory runs every day: [PLACEHOLDER: what they do]",
    },
    problem: {
      ckb: "[PLACEHOLDER: the factory's problem before]",
      ar: "[PLACEHOLDER: the factory's problem before]",
      en: "[PLACEHOLDER: the factory's problem before]",
    },
    built: [
      {
        ckb: "[PLACEHOLDER: system 1]",
        ar: "[PLACEHOLDER: system 1]",
        en: "[PLACEHOLDER: system 1]",
      },
      {
        ckb: "[PLACEHOLDER: system 2]",
        ar: "[PLACEHOLDER: system 2]",
        en: "[PLACEHOLDER: system 2]",
      },
    ],
    images: [],
    featured: true,
    order: 1,
  },
  {
    slug: "restaurant-order-system",
    permission: "anonymous",
    client: { ckb: "دوو چێشتخانە", ar: "مطعمان", en: "Two restaurants" },
    label: { ckb: "چێشتخانە", ar: "مطاعم", en: "Restaurants" },
    tag: { ckb: "ڕاستەوخۆ", ar: "مباشر", en: "Real-time" },
    industry: "restaurant",
    kind: "software",
    headlineNumber: { ckb: "ڕاستەوخۆ", ar: "مباشر", en: "Live" },
    summary: {
      ckb: "داواکاری، چێشتخانە و مێزەکان لە هەمان چرکەدا نوێ دەبنەوە. لە دوو چێشتخانەدا کار دەکات.",
      ar: "الطلبات والمطبخ والطاولات تتحدث في نفس اللحظة. يعمل في مطعمين.",
      en: "Orders, kitchen and tables update the second anything changes. Running in two restaurants.",
    },
    problem: {
      ckb: "داواکارییەکان لە نێوان گارسۆن، چێشتخانە و کاشێردا ون دەبوون.",
      ar: "كانت الطلبات تضيع بين النادل والمطبخ والكاشير.",
      en: "Orders got lost between waiter, kitchen and cashier.",
    },
    built: [
      { ckb: "داواکاری ڕاستەوخۆ بۆ چێشتخانە", ar: "طلبات المطبخ المباشرة", en: "Live kitchen orders" },
      { ckb: "مێز و پسوولە", ar: "الطاولات والفواتير", en: "Tables & bills" },
    ],
    images: [],
    featured: true,
    order: 2,
  },
  {
    slug: "own-app",
    permission: "named",
    client: {
      ckb: "[PLACEHOLDER: app name]",
      ar: "[PLACEHOLDER: app name]",
      en: "[PLACEHOLDER: app name]",
    },
    label: { ckb: "ئەپەکانی خۆمان", ar: "تطبيقاتنا", en: "Our own apps" },
    industry: "other",
    kind: "app",
    summary: {
      ckb: "ئەپ کە خۆمان دیزاین، دروست و بەڕێوەی دەبەین. [PLACEHOLDER: one line about the app]",
      ar: "تطبيقات نصممها ونبنيها وندير تشغيلها بأنفسنا. [PLACEHOLDER: one line about the app]",
      en: "Apps we design, build and run ourselves. [PLACEHOLDER: one line about the app]",
    },
    problem: {
      ckb: "[PLACEHOLDER: app problem]",
      ar: "[PLACEHOLDER: app problem]",
      en: "[PLACEHOLDER: app problem]",
    },
    built: [{ ckb: "[PLACEHOLDER: app]", ar: "[PLACEHOLDER: app]", en: "[PLACEHOLDER: app]" }],
    images: [],
    featured: true,
    order: 3,
  },
  {
    slug: "network-cctv",
    permission: "anonymous",
    client: {
      ckb: "[PLACEHOLDER: client name]",
      ar: "[PLACEHOLDER: client name]",
      en: "[PLACEHOLDER: client name]",
    },
    label: { ckb: "تۆڕ و کامێرا", ar: "شبكات وكاميرات", en: "Networks & cameras" },
    industry: "other",
    kind: "network",
    summary: {
      ckb: "وای-فای، تۆڕ و کامێرا بۆ بیناکە پلان کران و دامەزران. [PLACEHOLDER: what we did]",
      ar: "تم تخطيط الواي فاي والشبكة والكاميرات للمبنى وتركيبها. [PLACEHOLDER: what we did]",
      en: "Wi-Fi, network and CCTV planned for the building and set up. [PLACEHOLDER: what we did]",
    },
    problem: {
      ckb: "[PLACEHOLDER: client problem]",
      ar: "[PLACEHOLDER: client problem]",
      en: "[PLACEHOLDER: client problem]",
    },
    built: [{ ckb: "[PLACEHOLDER: setup]", ar: "[PLACEHOLDER: setup]", en: "[PLACEHOLDER: setup]" }],
    images: [],
    featured: true,
    order: 4,
  },
] satisfies Project[];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
