import type { MoreProject } from "@/lib/schemas";

/** Smaller projects, shown together on /work/more. Clients stay anonymous; demos use made-up data. */
export const moreWork: MoreProject[] = [
  {
    id: "mall",
    title: { ckb: "سیستەمی مۆڵ و شوقەی نیشتەجێبوون", ar: "نظام مول سكني", en: "A residential mall system" },
    summary: {
      ckb: "داشبۆردێک بۆ ئیدارە و ئەپێک بۆ خاوەن دووکانەکان: بینا، شوقە و کرێچی، دووکان و کاڵا، و گەیاندنی داواکاری بۆ بەردەرگای شوقەکان.",
      ar: "لوحة للإدارة وتطبيق لأصحاب المحلات: المباني والشقق والسكان، المحلات والمنتجات، وطلبات تصل إلى باب الشقة.",
      en: "A dashboard for the management and an app for shop owners: buildings, apartments and tenants, shops and products, and orders delivered to apartments.",
    },
    features: [
      { ckb: "ئاگاداری ڕاستەوخۆ", ar: "إشعارات فورية", en: "Live notifications" },
      { ckb: "ناردنی کێشە و داواکاری بۆ ئیدارە", ar: "تذاكر دعم", en: "Support tickets" },
      {
        ckb: "ڕاپۆرت و مێژووی هەموو جووڵەیەک",
        ar: "تقارير وسجل الحركات",
        en: "Reports and activity history",
      },
    ],
    tech: ["React", "TypeScript", "Redux"],
    demos: [
      {
        label: { ckb: "ئیدارە", ar: "الإدارة", en: "Admin" },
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
      ckb: "ئۆفیسی دابەشکردنی زەوی",
      ar: "مكتب توزيع أراضٍ",
      en: "A land-allocation office",
    },
    summary: {
      ckb: "هەر مامەڵەیەک بە پێنج هەنگاو دەڕوات. سیستەمەکە بە OCR ناسنامە دەخوێنێتەوە، نووسراوەکان خۆی ئامادە دەکات، و بەبێ ئینتەرنێت کار دەکات.",
      ar: "كل معاملة تمر بخمس خطوات. النظام يقرأ الهويات بالـ OCR، ويجهّز الكتب الرسمية وحده، ويعمل بدون إنترنت تماماً.",
      en: "Every case moves through five steps. ID cards are read with OCR, letters are generated for you, and it runs fully offline.",
    },
    features: [
      {
        ckb: "خوێندنەوەی ناسنامە بە کوردی، عەرەبی و ئینگلیزی",
        ar: "قراءة الهويات بالكردية والعربية والإنجليزية",
        en: "ID cards read in Kurdish, Arabic and English",
      },
      { ckb: "نووسراوی ئامادە بۆ چاپ", ar: "كتب جاهزة للطباعة", en: "Letters ready to print" },
      { ckb: "هەر گۆڕانکارییەک تۆمار دەبێت", ar: "سجل لكل تغيير", en: "A record of every change" },
    ],
    tech: ["Django", "PostgreSQL", "React", "OCR"],
    demos: [],
  },
  {
    id: "rent",
    title: { ckb: "حیسابی کرێ", ar: "متابعة الإيجارات", en: "A rent tracker" },
    summary: {
      ckb: "ئەپێکی Windows بۆ کرێی چەند خانوو و دووکانێک: کام مانگ دراوە، چەند وەرگیراوە و چەند ماوە، لەگەڵ وەسڵ و ڕاپۆرتی چاپکراو.",
      ar: "تطبيق Windows لإيجارات عدة عقارات: أي شهر مدفوع، كم استلمت وكم باقي، مع وصولات وتقارير مطبوعة.",
      en: "A Windows app for rent across many properties: which months are paid, what came in and what is still owed, with printed receipts and reports.",
    },
    features: [
      { ckb: "بەبێ ئینتەرنێت کار دەکات", ar: "يعمل بدون إنترنت", en: "Works with no internet" },
      {
        ckb: "هەموو زانیارییەکان لە کۆمپیوتەری خۆت دەمێننەوە",
        ar: "كل البيانات تبقى على حاسبتك",
        en: "All data stays on your computer",
      },
      {
        ckb: "سێ زمان، بە ڕووناک و تاریک",
        ar: "ثلاث لغات، فاتح وداكن",
        en: "Three languages, light and dark",
      },
    ],
    tech: ["Electron", "React", "SQLite"],
    demos: [
      {
        label: { ckb: "دیمۆ", ar: "ديمو", en: "Demo" },
        url: "https://rent-tracker-demo.vercel.app",
      },
    ],
  },
  {
    id: "vet",
    title: { ckb: "کلینیکی ئاژەڵ", ar: "عيادة بيطرية", en: "A vet clinic" },
    summary: {
      ckb: "سیستەمێک بۆ یەک کۆمپیوتەر، بەبێ ئینتەرنێت: فرۆشتن، مەخزەنی دەرمان بەپێی بەرواری بەسەرچوون، فایلی ئاژەڵ و خاوەنەکەی، ڤاکسین و هێشتنەوەی ئاژەڵ.",
      ar: "نظام لحاسبة واحدة بدون إنترنت: المبيعات، مخزون الأدوية حسب تاريخ الانتهاء، ملفات الحيوانات وأصحابها، اللقاحات والإيواء.",
      en: "A system for one computer, no internet needed: sales, medicine stock by expiry date, pet and owner records, vaccinations and boarding.",
    },
    features: [
      {
        ckb: "نۆرە، و لیستی ئەوانەی دەبێت تەلەفۆنیان بۆ بکرێت",
        ar: "مواعيد وقائمة اتصالات للتذكير",
        en: "Appointments and a reminder call list",
      },
      { ckb: "ژماردنی پارەی قاسە، ڕۆژانە", ar: "جرد الصندوق اليومي", en: "Daily cash count" },
      { ckb: "ڕاپۆرت", ar: "تقارير", en: "Reports" },
    ],
    tech: ["React", "Node.js", "SQLite"],
    demos: [],
  },
  {
    id: "beauty",
    title: { ckb: "فرۆشگای جوانکاری", ar: "متجر تجميل", en: "A beauty store" },
    summary: {
      ckb: "ئەپێکی مۆبایل بۆ کڕیار، و داشبۆردێک کە خاوەنەکەی کاڵا، داواکاری و کڕیارەکانی لێ بەڕێوە دەبات، تەنانەت شێوەی پەڕەی یەکەمی ئەپەکەش خۆی دەیگۆڕێت.",
      ar: "تطبيق موبايل للزبائن، ولوحة يدير منها صاحب المتجر المنتجات والطلبات والزبائن، وحتى شكل الصفحة الأولى في التطبيق.",
      en: "A phone app for customers, and a dashboard where the owner runs products, orders, customers and even the layout of the app's home page.",
    },
    features: [
      { ckb: "کڕین لەناو ئەپەکە", ar: "الشراء من داخل التطبيق", en: "Checkout inside the app" },
      { ckb: "ستۆری و پۆست", ar: "ستوري ومنشورات", en: "Stories and posts" },
      { ckb: "سێ زمان", ar: "ثلاث لغات", en: "Three languages" },
    ],
    tech: ["Flutter", "NestJS", "PostgreSQL"],
    demos: [],
  },
];
