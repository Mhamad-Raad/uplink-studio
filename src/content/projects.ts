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
      {
        ckb: "خاڵی فرۆشتن: لەناو چێشتخانە، بردن و گەیاندن",
        ar: "نقطة بيع: صالة وسفري وتوصيل",
        en: "Point of sale: dine-in, takeaway and delivery",
      },
      { ckb: "نەخشەی ڕاستەوخۆی مێزەکان", ar: "مخطط مباشر للطاولات", en: "A live floor plan" },
      {
        ckb: "تێچووی هەر خواردنێک و قازانجی ڕاستەقینە",
        ar: "تكلفة كل طبق والربح الحقيقي",
        en: "Dish costs and real profit",
      },
    ],
    images: [
      {
        src: "/img/work/restaurant-order-system/floor",
        alt: {
          ckb: "نەخشەی مێزەکان بە کوردی: مێزە گیراوەکان، ماوەی دانیشتن و حیسابە کراوەکان.",
          ar: "مخطط الطاولات بالكردية: الطاولات المشغولة، مدة الجلوس والحسابات المفتوحة.",
          en: "The floor plan in Kurdish: busy tables, how long each has been seated, and open tabs.",
        },
      },
      {
        src: "/img/work/restaurant-order-system/pos",
        alt: {
          ckb: "شاشەی خاڵی فرۆشتن: مینیو بە وێنەوە، و داواکارییەکی کراوە بە کۆی گشتی.",
          ar: "شاشة نقطة البيع: قائمة بالصور، وطلب مفتوح مع المجموع.",
          en: "The point of sale: a menu with photos, and an open order with its total.",
        },
      },
    ],
    demo: { url: "https://cafeshowcase.krdsuli.com", email: "admin@demo.local", password: "password" },
    featured: true,
    order: 2,
  },
  {
    slug: "clinic",
    permission: "anonymous",
    client: { ckb: "کلینیکێک", ar: "عيادة", en: "A clinic" },
    label: { ckb: "کلینیک", ar: "عيادة", en: "Clinic" },
    tag: { ckb: "پۆرتاڵی نەخۆش", ar: "بوابة المرضى", en: "Patient portal" },
    industry: "clinic",
    kind: "software",
    headlineNumber: { ckb: "QR", ar: "QR", en: "QR" },
    summary: {
      ckb: "یەک سیستەم بۆ هەموو سەردانێک: پێشوازی، پەرستار، پزیشک، تاقیگە و پارەدان. نەخۆشەکان ئەنجامەکانیان لەسەر مۆبایل دەبینن.",
      ar: "نظام واحد لكل زيارة: الاستقبال والممرض والطبيب والمختبر والدفع. ويرى المرضى نتائجهم على الهاتف.",
      en: "One system for every visit: reception, nurse, doctor, lab and checkout. Patients see their results on their phone.",
    },
    problem: {
      ckb: "هەر هەنگاوێکی سەردان کاغەزی خۆی هەبوو، بۆیە هەمان زانیاری چەند جار دەنووسرایەوە.",
      ar: "كانت لكل خطوة من الزيارة أوراقها الخاصة، فتُكتب المعلومات نفسها مرات عدة.",
      en: "Every step of a visit had its own paper, so the same details were written again and again.",
    },
    built: [
      {
        ckb: "شاشەی پێشوازی، پەرستار و پزیشک",
        ar: "شاشات الاستقبال والممرض والطبيب",
        en: "Reception, nurse and doctor screens",
      },
      { ckb: "داواکاری و ئەنجامی تاقیگە", ar: "طلبات المختبر ونتائجها", en: "Lab orders and results" },
      { ckb: "کۆگای دەرمان و پسوولە", ar: "مخزون الصيدلية والفواتير", en: "Pharmacy stock and invoices" },
      {
        ckb: "پۆرتاڵی نەخۆش بە کارتی QR",
        ar: "بوابة المرضى ببطاقة QR",
        en: "A patient portal with a QR card",
      },
      {
        ckb: "ڕۆڵی کارمەندان و تۆماری هەموو گۆڕانکارییەک",
        ar: "أدوار الموظفين وسجل لكل تغيير",
        en: "Staff roles and a log of every change",
      },
    ],
    images: [
      {
        src: "/img/work/clinic/dashboard",
        alt: {
          ckb: "داشبۆردی کلینیک بە کوردی: نەخۆشەکانی ئەمڕۆ، ئەنجامی تاقیگە بۆ پەسەندکردن و پسوولە نەدراوەکان.",
          ar: "لوحة العيادة بالكردية: مرضى اليوم، نتائج مختبر بانتظار الموافقة والفواتير غير المدفوعة.",
          en: "The clinic dashboard in Kurdish: today's patients, lab results to approve and unpaid bills.",
        },
      },
      {
        src: "/img/work/clinic/portal",
        alt: {
          ckb: "پۆرتاڵی نەخۆش: ئەنجامی تاقیگە بە ڕەنگ، بەشەکانی جەستە و دوایین سەردان.",
          ar: "بوابة المريض: نتائج المختبر بالألوان، أجزاء الجسم وآخر زيارة.",
          en: "The patient portal: colour-coded lab results, body areas and the last visit.",
        },
      },
    ],
    featured: true,
    order: 3,
  },
  {
    slug: "perfume-boutique",
    permission: "anonymous",
    client: { ckb: "دووکانێکی عەتر", ar: "متجر عطور", en: "A perfume boutique" },
    label: { ckb: "دووکان", ar: "متجر", en: "Shop" },
    tag: { ckb: "ماڵپەڕ + سیستەم", ar: "موقع + نظام", en: "Website + system" },
    industry: "shop",
    kind: "web",
    headlineNumber: { ckb: "$ + د.ع", ar: "$ + د.ع", en: "$ + IQD" },
    summary: {
      ckb: "ماڵپەڕێکی ڕەش و ئاڵتوونی بۆ عەترەکانی دووکانەکە، و سیستەمێک لە پشتیەوە بۆ فرۆشتن، کۆگا و قەرز بە دۆلار و دینار.",
      ar: "موقع بالأسود والذهبي لعطور المتجر، وخلفه نظام للمبيعات والمخزون والديون بالدولار والدينار.",
      en: "A black-and-gold website for the shop's perfumes, and a system behind it for sales, stock and debts in dollars and dinars.",
    },
    problem: {
      ckb: "عەترەکان تەنها لە سۆشیال میدیادا پیشان دەدران، و فرۆشتن، کۆگا و قەرزەکان بە دەست دەنووسران.",
      ar: "كانت العطور تُعرض على وسائل التواصل فقط، وكانت المبيعات والمخزون والديون تُسجَّل يدوياً.",
      en: "The perfumes were only shown on social media, and sales, stock and debts were kept by hand.",
    },
    built: [
      {
        ckb: "ماڵپەڕێک بە لاپەڕەیەک بۆ هەر عەترێک",
        ar: "موقع بصفحة لكل عطر",
        en: "A website with a page for every perfume",
      },
      { ckb: "حیجزکردن بە واتسئاپ", ar: "الحجز عبر واتساب", en: "Reserve on WhatsApp" },
      { ckb: "فرۆشتن بە دۆلار و دینار", ar: "المبيعات بالدولار والدينار", en: "Sales in dollars and dinars" },
      {
        ckb: "کۆگا، کڕین و دابینکەران",
        ar: "المخزون والمشتريات والموردون",
        en: "Stock, purchases and suppliers",
      },
      {
        ckb: "قەرزی کڕیاران و ڕاپۆرتی مانگانە",
        ar: "ديون العملاء والتقارير الشهرية",
        en: "Customer debts and monthly reports",
      },
    ],
    images: [
      {
        src: "/img/work/perfume-boutique/collection",
        alt: {
          ckb: "ماڵپەڕی دووکانەکە: لیستی عەترەکان بە ڕەش و ئاڵتوونی، بە فلتەر بەپێی جۆری بۆن.",
          ar: "موقع المتجر: مجموعة العطور بالأسود والذهبي، مع تصفية حسب عائلة العطر.",
          en: "The shop's website: the perfume collection in black and gold, filtered by scent family.",
        },
      },
      {
        src: "/img/work/perfume-boutique/dashboard",
        alt: {
          ckb: "داشبۆردی سیستەمی فرۆشتن: فرۆشتن، خەرجی و قازانجی مانگ بە دۆلار و دینار بە جیا.",
          ar: "لوحة نظام المبيعات: مبيعات الشهر ومصاريفه وأرباحه بالدولار والدينار كلٌّ على حدة.",
          en: "The sales system's dashboard: the month's sales, expenses and profit, dollars and dinars kept apart.",
        },
      },
    ],
    featured: true,
    order: 4,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
