import type { MoreProject } from "@/lib/schemas";

/** Smaller projects, shown together on /work/more. Clients stay anonymous; demos use made-up data. */
export const moreWork: MoreProject[] = [
  {
    id: "mall",
    title: { ckb: "سیستەمی مۆڵێکی نیشتەجێبوون", ar: "نظام مجمّع سكني تجاري", en: "A residential mall system" },
    summary: {
      ckb: "داشبۆردێک بۆ بەڕێوەبەرایەتی و ئەپێک بۆ خاوەن دووکانەکان: باڵەخانە، شوقە و نیشتەجێبووان، دووکان و کاڵا، و داواکاری کە بۆ شوقەکان دەگەیەنرێت.",
      ar: "لوحة للإدارة وتطبيق لأصحاب المحلات: المباني والشقق والسكان، المحلات والمنتجات، والطلبات التي تُوصَّل إلى الشقق.",
      en: "A dashboard for the management and an app for shop owners: buildings, apartments and tenants, shops and products, and orders delivered to apartments.",
    },
    features: [
      { ckb: "ئاگاداری ڕاستەوخۆ", ar: "إشعارات مباشرة", en: "Live notifications" },
      { ckb: "تیکێتی پشتگیری", ar: "تذاكر الدعم", en: "Support tickets" },
      { ckb: "ڕاپۆرت و مێژووی چالاکی", ar: "تقارير وسجل النشاط", en: "Reports and activity history" },
    ],
    tech: ["React", "TypeScript", "Redux"],
    demos: [
      {
        label: { ckb: "داشبۆرد", ar: "لوحة الإدارة", en: "Admin" },
        url: "https://malldash-admin-demo.vercel.app",
      },
      {
        label: { ckb: "ئەپی دووکان", ar: "تطبيق المحل", en: "Shop app" },
        url: "https://malldash-vendor-demo.vercel.app",
      },
    ],
  },
  {
    id: "land",
    title: {
      ckb: "سیستەمی ئۆفیسی دابەشکردنی زەوی",
      ar: "نظام مكتب توزيع الأراضي",
      en: "A land-allocation office",
    },
    summary: {
      ckb: "هەر کەیسێک بە پێنج هەنگاو دەڕوات. ناسنامەکان بە OCR دەخوێنرێنەوە، نامەکان خۆکار دروست دەبن، و بە تەواوی بێ ئینتەرنێت کار دەکات.",
      ar: "تمرّ كل قضية بخمس خطوات. تُقرأ الهويات بتقنية OCR، وتُنشأ الكتب الرسمية تلقائياً، ويعمل النظام دون إنترنت تماماً.",
      en: "Every case moves through five steps. ID cards are read with OCR, letters are generated for you, and it runs fully offline.",
    },
    features: [
      {
        ckb: "خوێندنەوەی ناسنامە بە کوردی، عەرەبی و ئینگلیزی",
        ar: "قراءة الهويات بالكردية والعربية والإنجليزية",
        en: "ID cards read in Kurdish, Arabic and English",
      },
      { ckb: "نامەی ئامادە بۆ چاپ", ar: "كتب جاهزة للطباعة", en: "Letters ready to print" },
      { ckb: "تۆماری هەموو گۆڕانکارییەک", ar: "سجل لكل تغيير", en: "A record of every change" },
    ],
    tech: ["Django", "PostgreSQL", "React", "OCR"],
    demos: [],
  },
  {
    id: "rent",
    title: { ckb: "بەدواداچوونی کرێ", ar: "متابعة الإيجارات", en: "A rent tracker" },
    summary: {
      ckb: "ئەپێکی ویندۆز بۆ کرێی چەندین موڵک: کام مانگ دراوە، چەند وەرگیراوە و چەند ماوە، بە پسوولە و ڕاپۆرتی چاپکراو.",
      ar: "تطبيق ويندوز لإيجارات عدة عقارات: أي الأشهر دُفعت، وكم استُلم، وكم بقي، مع إيصالات وتقارير مطبوعة.",
      en: "A Windows app for rent across many properties: which months are paid, what came in and what is still owed, with printed receipts and reports.",
    },
    features: [
      { ckb: "بێ ئینتەرنێت کار دەکات", ar: "يعمل دون إنترنت", en: "Works with no internet" },
      {
        ckb: "هەموو داتاکان لەسەر کۆمپیوتەرەکەت",
        ar: "كل البيانات على حاسوبك",
        en: "All data stays on your computer",
      },
      { ckb: "سێ زمان، ڕووناک و تاریک", ar: "ثلاث لغات، فاتح وداكن", en: "Three languages, light and dark" },
    ],
    tech: ["Electron", "React", "SQLite"],
    demos: [
      {
        label: { ckb: "دیمۆ", ar: "النسخة التجريبية", en: "Demo" },
        url: "https://rent-tracker-demo.vercel.app",
      },
    ],
  },
  {
    id: "vet",
    title: { ckb: "کلینیکێکی ڤێتێرنەری", ar: "عيادة بيطرية", en: "A vet clinic" },
    summary: {
      ckb: "سیستەمێک بۆ یەک کۆمپیوتەر بێ ئینتەرنێت: فرۆشتن، کۆگای دەرمان بە بەرواری بەسەرچوون، تۆماری ئاژەڵ و خاوەنەکانیان، کوتان و چاودێری ئاژەڵ.",
      ar: "نظام لحاسوب واحد دون إنترنت: البيع، ومخزون الأدوية حسب تاريخ الانتهاء، وسجلات الحيوانات وأصحابها، واللقاحات والإيواء.",
      en: "A system for one computer, no internet needed: sales, medicine stock by expiry date, pet and owner records, vaccinations and boarding.",
    },
    features: [
      {
        ckb: "نۆرە و لیستی پەیوەندی بۆ بیرخستنەوە",
        ar: "المواعيد وقائمة اتصالات للتذكير",
        en: "Appointments and a reminder call list",
      },
      { ckb: "ژماردنی پارەی سندوق", ar: "مطابقة النقد", en: "Daily cash count" },
      { ckb: "ڕاپۆرت", ar: "تقارير", en: "Reports" },
    ],
    tech: ["React", "Node.js", "SQLite"],
    demos: [],
  },
  {
    id: "beauty",
    title: { ckb: "فرۆشگایەکی جوانکاری", ar: "متجر مستحضرات تجميل", en: "A beauty store" },
    summary: {
      ckb: "ئەپێکی مۆبایل بۆ کڕیاران، و داشبۆردێک کە خاوەنەکە کاڵا، داواکاری، کڕیار و تەنانەت شێوەی پەڕەی سەرەکی ئەپەکەی پێ ڕێکدەخات.",
      ar: "تطبيق هاتف للعملاء، ولوحة يدير بها المالك المنتجات والطلبات والعملاء وحتى شكل الصفحة الرئيسية للتطبيق.",
      en: "A phone app for customers, and a dashboard where the owner runs products, orders, customers and even the layout of the app's home page.",
    },
    features: [
      { ckb: "کڕین لە ناو ئەپەکەدا", ar: "الشراء من داخل التطبيق", en: "Checkout inside the app" },
      { ckb: "چیرۆک و بابەت", ar: "قصص ومقالات", en: "Stories and posts" },
      { ckb: "سێ زمان", ar: "ثلاث لغات", en: "Three languages" },
    ],
    tech: ["Flutter", "NestJS", "PostgreSQL"],
    demos: [],
  },
];
