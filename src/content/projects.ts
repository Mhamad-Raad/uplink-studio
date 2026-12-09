import type { Project } from "@/lib/schemas";

/**
 * Real client work. Clients stay anonymous until they give written permission
 * (the permission itself is never stored here).
 */
export const projects: Project[] = [
  {
    slug: "water-factory",
    permission: "anonymous",
    client: { ckb: "کارگەیەکی ئاو", ar: "مصنع مياه", en: "A water factory" },
    label: { ckb: "کارگە", ar: "مصنع", en: "Factory" },
    tag: { ckb: "تایبەت", ar: "مخصص", en: "Tailored" },
    industry: "factory",
    kind: "software",
    headlineNumber: { ckb: "×2", ar: "×2", en: "×2" },
    summary: {
      ckb: "دوو سیستەم بە پێی کاری ڕۆژانەی کارگەکە: یەکێکیان بۆ پالێتە بەقەرزدراوەکان و بارمتەکان، ئەوی تریان بۆ کۆگا، فرۆشتن و حیسابات.",
      ar: "نظامان على مقاس العمل اليومي للمصنع: الأول للمنصات المُعارة والتأمينات، والثاني للمخزون والمبيعات والحسابات.",
      en: "Two systems built around how the factory runs every day: one for lent pallets and deposits, one for stock, sales and accounts.",
    },
    problem: {
      ckb: "پالێتەکان دەچوونە لای کڕیاران و نەدەزانرا کێ چەندی لایە. فرۆشتن، قەرز و کۆگا لە دەفتەر و ئێکسڵی جیاوازدا بوون.",
      ar: "كانت المنصات تخرج إلى العملاء دون معرفة ما لدى كل عميل منها، وكانت المبيعات والديون والمخزون موزعة بين الدفاتر وملفات إكسل.",
      en: "Pallets went out to customers and nobody knew who held how many. Sales, debts and stock were spread across notebooks and Excel files.",
    },
    built: [
      {
        ckb: "قەرزدان و گەڕاندنەوەی پالێت و بارمتە",
        ar: "إعارة المنصات وإرجاعها والتأمينات",
        en: "Pallet lending, returns and deposits",
      },
      {
        ckb: "کۆگا و کەرەستە، بە نرخی کڕین",
        ar: "المخزون والمواد بسعر الشراء",
        en: "Stock and materials at cost",
      },
      {
        ckb: "فرۆشتن و پارەدان بە دینار و دۆلار",
        ar: "المبيعات والمدفوعات بالدينار والدولار",
        en: "Sales and payments in dinars and dollars",
      },
      {
        ckb: "قەرزی کۆمپانیاکان و ڕاپۆرت بە ئێکسڵ",
        ar: "ديون الشركات وتقارير بصيغة إكسل",
        en: "Company balances and Excel reports",
      },
      {
        ckb: "مێژووی تەواوی هەموو گۆڕانکارییەک",
        ar: "سجل كامل لكل تغيير",
        en: "A full history of every change",
      },
    ],
    result: {
      ckb: "ئێستا کارگەکە لە هەر ساتێکدا دەزانێت هەر کڕیارێک چەند پالێتی لایە و چەندی قەرزارە.",
      ar: "يعرف المصنع الآن في أي لحظة عدد المنصات لدى كل عميل وكم يدين له.",
      en: "The factory now knows, at any moment, how many pallets each customer holds and what they owe.",
    },
    images: [
      {
        src: "/img/work/water-factory/pallets",
        alt: {
          ckb: "داشبۆردی سیستەمی پالێت بە کوردی: پالێتی لای کڕیاران، کۆی قەرز، بارمتە و دوایین چالاکییەکان.",
          ar: "لوحة نظام المنصات بالكردية: المنصات لدى العملاء، مجموع الديون، التأمينات وآخر العمليات.",
          en: "The pallet system's dashboard in Kurdish: pallets out with customers, total debt, deposits and recent activity.",
        },
      },
      {
        src: "/img/work/water-factory/warehouse",
        alt: {
          ckb: "داشبۆردی سیستەمی کۆگا و فرۆشتن بە کوردی: فرۆشتنی ئەمڕۆ، چارتی فرۆشتن و کڕین، و قەرزی کۆمپانیاکان.",
          ar: "لوحة نظام المخزون والمبيعات بالكردية: مبيعات اليوم، رسم بياني للمبيعات والمشتريات، وديون الشركات.",
          en: "The stock and sales system's dashboard in Kurdish: today's sales, a sales and purchases chart, and company balances.",
        },
      },
    ],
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
      ar: "تتحدّث الطلبات والمطبخ والطاولات في اللحظة نفسها. يعمل في مطعمين.",
      en: "Orders, kitchen and tables update the second anything changes. Running in two restaurants.",
    },
    problem: {
      ckb: "داواکارییەکان لە نێوان گارسۆن، چێشتخانە و کاشێردا ون دەبوون.",
      ar: "كانت الطلبات تضيع بين النادل والمطبخ والمحاسب.",
      en: "Orders got lost between waiter, kitchen and cashier.",
    },
    built: [
      { ckb: "داواکاری ڕاستەوخۆ بۆ چێشتخانە", ar: "طلبات مباشرة إلى المطبخ", en: "Live kitchen orders" },
      { ckb: "مێز و پسوولە", ar: "الطاولات والفواتير", en: "Tables & bills" },
      { ckb: "مینیو و نرخ", ar: "القائمة والأسعار", en: "Menu & prices" },
    ],
    images: [],
    featured: true,
    order: 2,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
