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
    tag: { ckb: "تایبەت بە خۆیان", ar: "على قياسهم", en: "Tailored" },
    industry: "factory",
    kind: "software",
    headlineNumber: { ckb: "×2", ar: "×2", en: "×2" },
    summary: {
      ckb: "دوو سیستەم بە شێوازی ئیشی ڕۆژانەی کارگەکە: یەکێکیان بۆ ئەو پالێتانەی دەچنە لای کڕیار و تەئمیناتەکەیان، ئەوی تریان بۆ مەخزەن، فرۆشتن و حیسابات.",
      ar: "نظامان على طريقة شغل المصنع اليومية: واحد للطبليات التي تخرج إلى الزبائن وتأميناتها، وواحد للمخزون والمبيعات والحسابات.",
      en: "Two systems built around how the factory runs every day: one for lent pallets and deposits, one for stock, sales and accounts.",
    },
    problem: {
      ckb: "پالێت دەچووە لای کڕیار و کەس نەیدەزانی کێ چەندی لایە. فرۆشتن، قەرز و مەخزەنیش هەریەکەیان لە دەفتەرێک یان فایلێکی Excel بوون.",
      ar: "كانت الطبليات تخرج إلى الزبائن ولا أحد يعرف كم بقي عند كل واحد. والمبيعات والديون والمخزون موزعة بين الدفاتر وملفات Excel.",
      en: "Pallets went out to customers and nobody knew who held how many. Sales, debts and stock were spread across notebooks and Excel files.",
    },
    built: [
      {
        ckb: "پێدان و گەڕاندنەوەی پالێت، لەگەڵ تەئمینات",
        ar: "تسليم الطبليات وإرجاعها وتأميناتها",
        en: "Pallet lending, returns and deposits",
      },
      {
        ckb: "مەخزەن و کەرەستە، بە نرخی کڕین",
        ar: "المخزون والمواد بسعر الشراء",
        en: "Stock and materials at cost",
      },
      {
        ckb: "فرۆشتن و پارەدان بە دینار و دۆلار",
        ar: "المبيعات والدفعات بالدينار والدولار",
        en: "Sales and payments in dinars and dollars",
      },
      {
        ckb: "قەرزی کۆمپانیاکان و ڕاپۆرتی Excel",
        ar: "حسابات الشركات وتقارير Excel",
        en: "Company balances and Excel reports",
      },
      {
        ckb: "هەر گۆڕانکارییەک کرابێت، دیارە",
        ar: "سجل كامل لكل تغيير",
        en: "A full history of every change",
      },
    ],
    result: {
      ckb: "ئێستا کارگەکە هەر کاتێک بیەوێت دەزانێت هەر کڕیارێک چەند پالێتی لایە و چەند قەرزارە.",
      ar: "الآن يعرف المصنع في أي لحظة كم طبلية عند كل زبون وكم عليه.",
      en: "The factory now knows, at any moment, how many pallets each customer holds and what they owe.",
    },
    images: [
      {
        src: "/img/work/water-factory/pallets",
        alt: {
          ckb: "داشبۆردی سیستەمی پالێت بە کوردی: پالێتی لای کڕیاران، کۆی قەرز، تەئمینات و دوایین جووڵەکان.",
          ar: "لوحة نظام الطبليات بالكردية: الطبليات عند الزبائن، مجموع الديون، التأمينات وآخر الحركات.",
          en: "The pallet system's dashboard in Kurdish: pallets out with customers, total debt, deposits and recent activity.",
        },
      },
      {
        src: "/img/work/water-factory/warehouse",
        alt: {
          ckb: "داشبۆردی سیستەمی مەخزەن و فرۆشتن بە کوردی: فرۆشتنی ئەمڕۆ، چارتی فرۆشتن و کڕین، و قەرزی کۆمپانیاکان.",
          ar: "لوحة نظام المخزون والمبيعات بالكردية: مبيعات اليوم، رسم بياني للمبيعات والمشتريات، وحسابات الشركات.",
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
    client: { ckb: "دوو ڕێستۆرانت", ar: "مطعمان", en: "Two restaurants" },
    label: { ckb: "ڕێستۆرانت", ar: "مطاعم", en: "Restaurants" },
    tag: { ckb: "Real-time", ar: "Real-time", en: "Real-time" },
    industry: "restaurant",
    kind: "software",
    headlineNumber: { ckb: "Live", ar: "Live", en: "Live" },
    summary: {
      ckb: "هەر گۆڕانکارییەک بکرێت، یەکسەر لای گارسۆن، مەتبەخ و کاشێر دیارە. ئێستا لە دوو ڕێستۆرانت کار دەکات.",
      ar: "أي تغيير في الطلبات أو المطبخ أو الطاولات يظهر فوراً عند الجميع. يعمل الآن في مطعمين.",
      en: "Orders, kitchen and tables update the second anything changes. Running in two restaurants.",
    },
    problem: {
      ckb: "داواکاری لەنێوان گارسۆن، مەتبەخ و کاشێردا ون دەبوو.",
      ar: "كانت الطلبات تضيع بين النادل والمطبخ والكاشير.",
      en: "Orders got lost between waiter, kitchen and cashier.",
    },
    built: [
      { ckb: "Live kitchen orders", ar: "Live kitchen orders", en: "Live kitchen orders" },
      { ckb: "Tables & bills", ar: "Tables & bills", en: "Tables & bills" },
      { ckb: "Menu & prices", ar: "Menu & prices", en: "Menu & prices" },
      {
        ckb: "فرۆشتن لەناو ڕێستۆرانت، سەفەری و دیلیڤەری",
        ar: "نقطة بيع: داخل المطعم وسفري وتوصيل",
        en: "Point of sale: dine-in, takeaway and delivery",
      },
      { ckb: "نەخشەی مێزەکان، ڕاستەوخۆ", ar: "مخطط مباشر للطاولات", en: "A live floor plan" },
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
          ckb: "نەخشەی مێزەکان بە کوردی: کام مێز گیراوە، چەندە دانیشتوون و حیسابە کراوەکان.",
          ar: "مخطط الطاولات بالكردية: الطاولات المشغولة، مدة الجلوس والحسابات المفتوحة.",
          en: "The floor plan in Kurdish: busy tables, how long each has been seated, and open tabs.",
        },
      },
      {
        src: "/img/work/restaurant-order-system/pos",
        alt: {
          ckb: "شاشەی فرۆشتن: مینیو بە وێنەوە، و داواکارییەکی کراوە لەگەڵ کۆی پارەکەی.",
          ar: "شاشة البيع: قائمة بالصور، وطلب مفتوح مع المجموع.",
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
    tag: { ckb: "Patient portal", ar: "Patient portal", en: "Patient portal" },
    industry: "clinic",
    kind: "software",
    headlineNumber: { ckb: "QR", ar: "QR", en: "QR" },
    summary: {
      ckb: "یەک سیستەم بۆ هەموو سەردانەکە: پێشوازی، پەرستار، دکتۆر، تاقیگە و پارەدان. نەخۆشیش ئەنجامەکانی لە مۆبایلەکەی خۆی دەبینێت.",
      ar: "نظام واحد للزيارة كلها: الاستقبال والممرض والطبيب والمختبر والدفع. والمريض يشوف نتائجه على موبايله.",
      en: "One system for every visit: reception, nurse, doctor, lab and checkout. Patients see their results on their phone.",
    },
    problem: {
      ckb: "هەر بەشێک کاغەزی خۆی هەبوو، بۆیە هەمان زانیاری چەند جارێک دەنووسرایەوە.",
      ar: "كل قسم كان له أوراقه، فتُكتب نفس المعلومات مرة بعد مرة.",
      en: "Every step of a visit had its own paper, so the same details were written again and again.",
    },
    built: [
      {
        ckb: "شاشە بۆ پێشوازی، پەرستار و دکتۆر",
        ar: "شاشات للاستقبال والممرض والطبيب",
        en: "Reception, nurse and doctor screens",
      },
      { ckb: "داواکاری و ئەنجامی تاقیگە", ar: "طلبات المختبر ونتائجه", en: "Lab orders and results" },
      { ckb: "مەخزەنی دەرمان و وەسڵ", ar: "مخزون الصيدلية والفواتير", en: "Pharmacy stock and invoices" },
      {
        ckb: "نەخۆش بە کارتی QR ئەنجامەکانی دەبینێت",
        ar: "بطاقة QR يفتح بها المريض نتائجه",
        en: "A patient portal with a QR card",
      },
      {
        ckb: "هەر کارمەندێک دەسەڵاتی خۆی هەیە، و هەر گۆڕانکارییەک تۆمار دەبێت",
        ar: "صلاحيات لكل موظف وسجل لكل تغيير",
        en: "Staff roles and a log of every change",
      },
    ],
    images: [
      {
        src: "/img/work/clinic/dashboard",
        alt: {
          ckb: "داشبۆردی کلینیک بە کوردی: نەخۆشەکانی ئەمڕۆ، ئەنجامی تاقیگە کە چاوەڕێی پەسەندکردنن و وەسڵە نەدراوەکان.",
          ar: "لوحة العيادة بالكردية: مرضى اليوم، نتائج مختبر تنتظر الموافقة وفواتير غير مدفوعة.",
          en: "The clinic dashboard in Kurdish: today's patients, lab results to approve and unpaid bills.",
        },
      },
      {
        src: "/img/work/clinic/portal",
        alt: {
          ckb: "لاپەڕەی نەخۆش: ئەنجامی تاقیگە بە ڕەنگ، بەشەکانی لەش و دوایین سەردان.",
          ar: "صفحة المريض: نتائج المختبر بالألوان، أجزاء الجسم وآخر زيارة.",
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
    client: { ckb: "دووکانێکی عەتر", ar: "محل عطور", en: "A perfume boutique" },
    label: { ckb: "دووکان", ar: "محل", en: "Shop" },
    tag: { ckb: "Website + system", ar: "Website + system", en: "Website + system" },
    industry: "shop",
    kind: "web",
    headlineNumber: { ckb: "$ + د.ع", ar: "$ + د.ع", en: "$ + IQD" },
    summary: {
      ckb: "وێبسایتێکی ڕەش و ئاڵتوونی بۆ عەترەکانی دووکانەکە، لەگەڵ سیستەمێک بۆ فرۆشتن، مەخزەن و قەرز بە دۆلار و دینار.",
      ar: "موقع بالأسود والذهبي لعطور المحل، ومعه نظام للمبيعات والمخزون والديون بالدولار والدينار.",
      en: "A black-and-gold website for the shop's perfumes, and a system behind it for sales, stock and debts in dollars and dinars.",
    },
    problem: {
      ckb: "عەترەکان تەنها لە سۆشیال میدیا دادەنران، و فرۆشتن، مەخزەن و قەرزیش بە دەست دەنووسران.",
      ar: "كانت العطور تُعرض على السوشيال ميديا فقط، والمبيعات والمخزون والديون تُكتب باليد.",
      en: "The perfumes were only shown on social media, and sales, stock and debts were kept by hand.",
    },
    built: [
      {
        ckb: "وێبسایتێک کە هەر عەترێک لاپەڕەی خۆی هەیە",
        ar: "موقع فيه صفحة لكل عطر",
        en: "A website with a page for every perfume",
      },
      { ckb: "حیجزکردن لە واتسئاپ", ar: "الحجز على واتساب", en: "Reserve on WhatsApp" },
      { ckb: "فرۆشتن بە دۆلار و دینار", ar: "المبيعات بالدولار والدينار", en: "Sales in dollars and dinars" },
      {
        ckb: "مەخزەن، کڕین و ئەو کۆمپانیایانەی لێیان دەکڕن",
        ar: "المخزون والمشتريات والموردون",
        en: "Stock, purchases and suppliers",
      },
      {
        ckb: "قەرزی کڕیاران و ڕاپۆرتی مانگانە",
        ar: "ديون الزبائن وتقارير شهرية",
        en: "Customer debts and monthly reports",
      },
    ],
    images: [
      {
        src: "/img/work/perfume-boutique/collection",
        alt: {
          ckb: "وێبسایتی دووکانەکە: عەترەکان بە ڕەش و ئاڵتوونی، کە دەتوانیت بەپێی جۆری بۆن بیانپاڵێویت.",
          ar: "موقع المحل: العطور بالأسود والذهبي، مع فلترة حسب نوع الرائحة.",
          en: "The shop's website: the perfume collection in black and gold, filtered by scent family.",
        },
      },
      {
        src: "/img/work/perfume-boutique/dashboard",
        alt: {
          ckb: "داشبۆردی سیستەمی فرۆشتن: فرۆشتن، خەرجی و قازانجی مانگەکە، دۆلار و دینار بە جیا.",
          ar: "لوحة نظام المبيعات: مبيعات الشهر ومصاريفه وأرباحه، الدولار والدينار كلٌّ وحده.",
          en: "The sales system's dashboard: the month's sales, expenses and profit, dollars and dinars kept apart.",
        },
      },
    ],
    featured: true,
    order: 4,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
