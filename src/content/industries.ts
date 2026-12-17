import type { Industry } from "@/lib/schemas";

export const industries: Industry[] = [
  {
    id: "factory",
    label: { ckb: "کارگە", ar: "مصنع", en: "Factory" },
    problem: {
      ckb: "مەخزەن، بەرهەم و فرۆشتن هەر هەمووی لە دەفتەر و Excel دایە.",
      ar: "المخزون والإنتاج والمبيعات كلها على الورق وفي Excel.",
      en: "Stock, production and sales live on paper and in Excel.",
    },
    builds: [
      { ckb: "Stock & materials", ar: "Stock & materials", en: "Stock & materials" },
      { ckb: "Sales & payments", ar: "Sales & payments", en: "Sales & payments" },
      { ckb: "Customer balances", ar: "Customer balances", en: "Customer balances" },
      {
        ckb: "Pallets, drivers & delivery",
        ar: "Pallets, drivers & delivery",
        en: "Pallets, drivers & delivery",
      },
    ],
    proof: {
      ckb: "ئێستا لە کارگەیەکی ئاو کار دەکات",
      ar: "يعمل الآن في مصنع مياه",
      en: "Running in a water factory",
    },
    proofProject: "water-factory",
    whatsappMessage: {
      ckb: "سڵاو، کارگەیەکم هەیە، دەمەوێت بزانم چیمان بۆ دەکەن.",
      ar: "مرحباً، عندي مصنع وأريد أن أعرف ماذا تقدرون تبنون لنا.",
      en: "Hi, I run a factory and want to see what you could build for us.",
    },
  },
  {
    id: "restaurant",
    label: { ckb: "ڕێستۆرانت و کافێ", ar: "مطعم وكافيه", en: "Restaurant & café" },
    problem: {
      ckb: "داواکاری لەنێوان گارسۆن، مەتبەخ و کاشێردا ون دەبێت.",
      ar: "الطلبات تضيع بين النادل والمطبخ والكاشير.",
      en: "Orders get lost between waiter, kitchen and cashier.",
    },
    builds: [
      { ckb: "Live kitchen orders", ar: "Live kitchen orders", en: "Live kitchen orders" },
      { ckb: "Tables & bills", ar: "Tables & bills", en: "Tables & bills" },
      { ckb: "Menu & prices", ar: "Menu & prices", en: "Menu & prices" },
      { ckb: "Daily sales report", ar: "Daily sales report", en: "Daily sales report" },
    ],
    proof: {
      ckb: "ئێستا لە 2 ڕێستۆرانت کار دەکات",
      ar: "يعمل الآن في مطعمين",
      en: "Running in 2 restaurants",
    },
    proofProject: "restaurant-order-system",
    whatsappMessage: {
      ckb: "سڵاو، ڕێستۆرانت یان کافێم هەیە، دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، عندي مطعم أو كافيه وأريد أن أعرف أكثر.",
      en: "Hi, I run a restaurant or café and want to know more.",
    },
  },
  {
    id: "clinic",
    label: { ckb: "کلینیک و دەرمانخانە", ar: "عيادة وصيدلية", en: "Clinic & pharmacy" },
    problem: {
      ckb: "نۆرەکان لە دەفتەردا دەنووسرێن و نەخۆش زۆر چاوەڕێ دەکات.",
      ar: "المواعيد مكتوبة في دفتر، والمرضى ينتظرون كثيراً.",
      en: "Appointments in notebooks. Patients waiting too long.",
    },
    builds: [
      { ckb: "Online booking", ar: "Online booking", en: "Online booking" },
      { ckb: "Patient records", ar: "Patient records", en: "Patient records" },
      { ckb: "Pharmacy stock", ar: "Pharmacy stock", en: "Pharmacy stock" },
      { ckb: "WhatsApp reminders", ar: "WhatsApp reminders", en: "WhatsApp reminders" },
    ],
    proof: { ckb: "بۆ کلینیکێکمان دروست کردووە", ar: "بنيناه لعيادة", en: "Built for a clinic" },
    proofProject: "clinic",
    whatsappMessage: {
      ckb: "سڵاو، کلینیک یان دەرمانخانەم هەیە، دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، عندي عيادة أو صيدلية وأريد أن أعرف أكثر.",
      en: "Hi, I run a clinic or pharmacy and want to know more.",
    },
  },
  {
    id: "shop",
    label: { ckb: "دووکان و مارکێت", ar: "محل وماركت", en: "Shop & market" },
    problem: {
      ckb: "نازانیت چی زۆر دەڕوات و چی خەریکە تەواو دەبێت.",
      ar: "لا تعرف ما الذي يُباع أكثر، ولا ما الذي قارب على النفاد.",
      en: "You don't know what sells best or what's running out.",
    },
    builds: [
      { ckb: "Point of sale", ar: "Point of sale", en: "Point of sale" },
      { ckb: "Low-stock alerts", ar: "Low-stock alerts", en: "Low-stock alerts" },
      { ckb: "Customer list", ar: "Customer list", en: "Customer list" },
      { ckb: "Online store", ar: "Online store", en: "Online store" },
    ],
    proof: {
      ckb: "بۆ دووکانێکی عەترمان دروست کردووە",
      ar: "بنيناه لمحل عطور",
      en: "Built for a perfume shop",
    },
    proofProject: "perfume-boutique",
    whatsappMessage: {
      ckb: "سڵاو، دووکان یان مارکێتم هەیە، دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، عندي محل أو ماركت وأريد أن أعرف أكثر.",
      en: "Hi, I run a shop or market and want to know more.",
    },
  },
  {
    id: "school",
    label: { ckb: "قوتابخانە و سەنتەر", ar: "مدرسة ومركز", en: "School & center" },
    problem: {
      ckb: "ناوی قوتابی، قیست و نمرەکان هەریەکەیان لە شوێنێکن.",
      ar: "بيانات الطلاب والأقساط والدرجات، كل شيء في مكان مختلف.",
      en: "Students, fees and grades are spread everywhere.",
    },
    builds: [
      { ckb: "Student records", ar: "Student records", en: "Student records" },
      { ckb: "Fees & payments", ar: "Fees & payments", en: "Fees & payments" },
      { ckb: "Grades & attendance", ar: "Grades & attendance", en: "Grades & attendance" },
      { ckb: "App for parents", ar: "App for parents", en: "App for parents" },
    ],
    whatsappMessage: {
      ckb: "سڵاو، قوتابخانە یان سەنتەرێکم هەیە، دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، عندي مدرسة أو مركز تدريب وأريد أن أعرف أكثر.",
      en: "Hi, I run a school or training center and want to know more.",
    },
  },
  {
    id: "property",
    label: { ckb: "عەقارات و هوتێل", ar: "عقارات وفندق", en: "Real estate & hotel" },
    problem: {
      ckb: "کڕیار ناتوانێت شوێنەکە ببینێت تا خۆی نەیەت.",
      ar: "الزبون لا يقدر أن يشوف المكان قبل أن يزوره.",
      en: "Customers can't see the place before they visit.",
    },
    builds: [
      { ckb: "360° virtual tours", ar: "360° virtual tours", en: "360° virtual tours" },
      { ckb: "Listings website", ar: "Listings website", en: "Listings website" },
      { ckb: "Booking system", ar: "Booking system", en: "Booking system" },
      { ckb: "Client follow-up", ar: "Client follow-up", en: "Client follow-up" },
    ],
    whatsappMessage: {
      ckb: "سڵاو، ئیشم عەقارات یان هوتێلە، دەمەوێت زیاتر بزانم.",
      ar: "مرحباً، أعمل في العقارات أو الفنادق وأريد أن أعرف أكثر.",
      en: "Hi, I work in real estate or hotels and want to know more.",
    },
  },
  {
    id: "other",
    label: { ckb: "بزنسی تر", ar: "شيء آخر", en: "Something else" },
    problem: {
      ckb: "پێمان بڵێ ئێستا چۆن ئیش دەکەیت، ئێمە سیستەمەکە بەو شێوەیە دروست دەکەین.",
      ar: "قل لنا كيف تشتغل اليوم، ونبني النظام على طريقتك.",
      en: "Tell us how you work today. We'll build around it.",
    },
    builds: [
      { ckb: "دێینە لات", ar: "نزورك", en: "We visit you" },
      { ckb: "لە ئیشەکەت تێدەگەین", ar: "نفهم شغلك خطوة بخطوة", en: "We map your work" },
      { ckb: "ڕێک ئەوەی دەتەوێت دروستی دەکەین", ar: "نبني ما تحتاجه بالضبط", en: "We build exactly that" },
      { ckb: "دواتریش لەگەڵتین", ar: "نبقى معك بعدها", en: "We stay to support it" },
    ],
    whatsappMessage: {
      ckb: "سڵاو، بزنسێکم هەیە، دەمەوێت باسی بکەین.",
      ar: "مرحباً، عندي شغل وأريد أن أتكلم معكم عنه.",
      en: "Hi, I have a business and want to talk about it.",
    },
  },
];
