import type { Industry } from "@/lib/schemas";

export const industries: Industry[] = [
  {
    id: "factory",
    label: { ckb: "کارگە", ar: "مصنع", en: "Factory" },
    problem: {
      ckb: "کۆگا، بەرهەمهێنان و فرۆشتن لەسەر کاغەز و لە ئێکسڵدان.",
      ar: "المخزون والإنتاج والمبيعات على الورق وفي ملفات إكسل.",
      en: "Stock, production and sales live on paper and in Excel.",
    },
    builds: [
      { ckb: "کۆگا و کەرەستە", ar: "المخزون والمواد", en: "Stock & materials" },
      { ckb: "فرۆشتن و پارەدان", ar: "المبيعات والمدفوعات", en: "Sales & payments" },
      { ckb: "قەرز و حیسابی کڕیار", ar: "ديون العملاء وحساباتهم", en: "Customer balances" },
      { ckb: "پالێت، شۆفێر و گەیاندن", ar: "المنصات والسائقون والتوصيل", en: "Pallets, drivers & delivery" },
    ],
    proof: {
      ckb: "لە کارگەیەکی ئاودا کار دەکات",
      ar: "يعمل في مصنع مياه",
      en: "Running in a water factory",
    },
    proofProject: "water-factory",
    whatsappMessage: {
      ckb: "سڵاو، کارگەم هەیە و دەمەوێت بزانم چیم بۆ دروست دەکەن.",
      ar: "مرحباً، لديّ مصنع وأودّ أن أعرف ما يمكنكم بناؤه لنا.",
      en: "Hi, I run a factory and want to see what you could build for us.",
    },
  },
  {
    id: "restaurant",
    label: { ckb: "چێشتخانە و کافێ", ar: "مطعم ومقهى", en: "Restaurant & café" },
    problem: {
      ckb: "داواکارییەکان لە نێوان گارسۆن، چێشتخانە و کاشێردا ون دەبن.",
      ar: "تضيع الطلبات بين النادل والمطبخ والمحاسب.",
      en: "Orders get lost between waiter, kitchen and cashier.",
    },
    builds: [
      { ckb: "داواکاری ڕاستەوخۆ بۆ چێشتخانە", ar: "طلبات المطبخ المباشرة", en: "Live kitchen orders" },
      { ckb: "مێز و پسوولە", ar: "الطاولات والفواتير", en: "Tables & bills" },
      { ckb: "مینیو و نرخ", ar: "القائمة والأسعار", en: "Menu & prices" },
      { ckb: "ڕاپۆرتی فرۆشی ڕۆژانە", ar: "تقرير المبيعات اليومي", en: "Daily sales report" },
    ],
    proof: { ckb: "کار دەکات لە 2 چێشتخانەدا", ar: "يعمل في مطعمين", en: "Running in 2 restaurants" },
    proofProject: "restaurant-order-system",
    whatsappMessage: {
      ckb: "سڵاو، چێشتخانە یان کافێم هەیە و دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، لديّ مطعم أو مقهى وأودّ معرفة المزيد.",
      en: "Hi, I run a restaurant or café and want to know more.",
    },
  },
  {
    id: "clinic",
    label: { ckb: "کلینیک و دەرمانخانە", ar: "عيادة وصيدلية", en: "Clinic & pharmacy" },
    problem: {
      ckb: "نۆرەکان لە دەفتەردان. نەخۆشەکان زۆر چاوەڕێ دەکەن.",
      ar: "المواعيد مدوّنة في دفاتر، والمرضى ينتظرون طويلاً.",
      en: "Appointments in notebooks. Patients waiting too long.",
    },
    builds: [
      { ckb: "نۆرەگرتنی ئۆنلاین", ar: "حجز عبر الإنترنت", en: "Online booking" },
      { ckb: "تۆماری نەخۆش", ar: "سجلات المرضى", en: "Patient records" },
      { ckb: "کۆگای دەرمان", ar: "مخزون الصيدلية", en: "Pharmacy stock" },
      { ckb: "بیرخستنەوە بە واتسئاپ", ar: "تذكير عبر واتساب", en: "WhatsApp reminders" },
    ],
    proof: { ckb: "بۆ کلینیکێک دروستکراوە", ar: "بُني لعيادة", en: "Built for a clinic" },
    proofProject: "clinic",
    whatsappMessage: {
      ckb: "سڵاو، کلینیک یان دەرمانخانەم هەیە و دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، لديّ عيادة أو صيدلية وأودّ معرفة المزيد.",
      en: "Hi, I run a clinic or pharmacy and want to know more.",
    },
  },
  {
    id: "shop",
    label: { ckb: "دووکان و مارکێت", ar: "متجر وسوق", en: "Shop & market" },
    problem: {
      ckb: "نازانیت چی زیاتر دەفرۆشرێت یان چی خەریکە تەواو دەبێت.",
      ar: "لا تعرف ما الأكثر مبيعاً، ولا ما الذي أوشك على النفاد.",
      en: "You don't know what sells best or what's running out.",
    },
    builds: [
      { ckb: "خاڵی فرۆشتن", ar: "نقطة البيع", en: "Point of sale" },
      { ckb: "ئاگاداری کەمبوونی کاڵا", ar: "تنبيهات نقص المخزون", en: "Low-stock alerts" },
      { ckb: "لیستی کڕیاران", ar: "قائمة العملاء", en: "Customer list" },
      { ckb: "فرۆشگای ئۆنلاین", ar: "متجر إلكتروني", en: "Online store" },
    ],
    proof: { ckb: "بۆ دووکانێکی عەتر دروستکراوە", ar: "بُني لمتجر عطور", en: "Built for a perfume shop" },
    proofProject: "perfume-boutique",
    whatsappMessage: {
      ckb: "سڵاو، دووکان یان مارکێتم هەیە و دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، لديّ متجر أو سوق وأودّ معرفة المزيد.",
      en: "Hi, I run a shop or market and want to know more.",
    },
  },
  {
    id: "school",
    label: { ckb: "قوتابخانە و پەیمانگا", ar: "مدرسة ومعهد", en: "School & center" },
    problem: {
      ckb: "زانیاری قوتابیان، کرێ و نمرەکان لە چەند شوێنێکی جیاوازدا بڵاون.",
      ar: "بيانات الطلاب والرسوم والدرجات متفرقة في أماكن كثيرة.",
      en: "Students, fees and grades are spread everywhere.",
    },
    builds: [
      { ckb: "تۆماری قوتابیان", ar: "سجلات الطلاب", en: "Student records" },
      { ckb: "کرێ و پارەدان", ar: "الرسوم والمدفوعات", en: "Fees & payments" },
      { ckb: "نمرە و ئامادەبوون", ar: "الدرجات والحضور", en: "Grades & attendance" },
      { ckb: "ئەپ بۆ دایک و باوک", ar: "تطبيق لأولياء الأمور", en: "App for parents" },
    ],
    whatsappMessage: {
      ckb: "سڵاو، قوتابخانە یان پەیمانگام هەیە و دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، لديّ مدرسة أو معهد وأودّ معرفة المزيد.",
      en: "Hi, I run a school or training center and want to know more.",
    },
  },
  {
    id: "property",
    label: { ckb: "خانووبەرە و هوتێل", ar: "عقارات وفنادق", en: "Real estate & hotel" },
    problem: {
      ckb: "کڕیاران ناتوانن شوێنەکە ببینن پێش ئەوەی سەردانی بکەن.",
      ar: "لا يستطيع العملاء رؤية المكان قبل زيارته.",
      en: "Customers can't see the place before they visit.",
    },
    builds: [
      { ckb: "گەشتی مەجازی 360°", ar: "جولات افتراضية 360°", en: "360° virtual tours" },
      { ckb: "ماڵپەڕی لیستەکان", ar: "موقع للعروض", en: "Listings website" },
      { ckb: "سیستەمی حیجزکردن", ar: "نظام حجز", en: "Booking system" },
      { ckb: "بەدواداچوونی کڕیار", ar: "متابعة العملاء", en: "Client follow-up" },
    ],
    whatsappMessage: {
      ckb: "سڵاو، کاری خانووبەرە یان هوتێلم هەیە و دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، أعمل في العقارات أو الفنادق وأودّ معرفة المزيد.",
      en: "Hi, I work in real estate or hotels and want to know more.",
    },
  },
  {
    id: "other",
    label: { ckb: "شتێکی تر", ar: "شيء آخر", en: "Something else" },
    problem: {
      ckb: "پێمان بڵێ ئەمڕۆ چۆن کار دەکەیت. ئێمە سیستەمەکە بە پێی ئەوە دروست دەکەین.",
      ar: "أخبرنا كيف تعمل اليوم، وسنبني النظام على هذا الأساس.",
      en: "Tell us how you work today. We'll build around it.",
    },
    builds: [
      { ckb: "سەردانت دەکەین", ar: "نزورك", en: "We visit you" },
      { ckb: "شێوەی کارەکەت دەنووسینەوە", ar: "نوثّق طريقة عملك", en: "We map your work" },
      { ckb: "ڕێک ئەوە دروست دەکەین", ar: "نبني ما تحتاجه بالضبط", en: "We build exactly that" },
      { ckb: "دواتریش لەگەڵتان دەبین", ar: "نبقى معك بعد التسليم", en: "We stay to support it" },
    ],
    whatsappMessage: {
      ckb: "سڵاو، کارێکم هەیە و دەمەوێت باسی بکەم.",
      ar: "مرحباً، لديّ عمل وأودّ التحدث عنه.",
      en: "Hi, I have a business and want to talk about it.",
    },
  },
];
