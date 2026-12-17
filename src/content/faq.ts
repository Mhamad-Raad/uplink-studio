import type { FaqItem } from "@/lib/schemas";

/** Questions people ask before they message. Facts only; no prices or promises the owner has not made. */
export const faq: FaqItem[] = [
  {
    q: { ckb: "بە چەند دەبێت؟", ar: "كم يكلف؟", en: "How much does it cost?" },
    a: {
      ckb: "بەپێی ئەوەیە چیت پێویستە. سەرەتا لە ئیشەکەت تێدەگەین، ئینجا پێش ئەوەی دەست پێ بکەین یەک نرخی ڕوونت پێ دەڵێین. بۆ ئەوەی دواتر شتێکی لەناکاو نەبێت.",
      ar: "حسب ما يحتاجه شغلك. نفهم أولاً كيف تشتغل، وبعدها نعطيك سعراً واحداً واضحاً قبل أن نبدأ. بلا مفاجآت بعدين.",
      en: "It depends on what your business needs. We first listen to how you work, then give you one clear price before anything starts. No surprises later.",
    },
  },
  {
    q: { ckb: "چەندی پێ دەچێت؟", ar: "كم يأخذ وقت؟", en: "How long does it take?" },
    a: {
      ckb: "وێبسایت زووتر تەواو دەبێت، سیستەمی گەورە کاتی زیاتری دەوێت. پێش دەستپێکردن لەسەر وادەکان ڕێک دەکەوین، و هەنگاو بە هەنگاو ئیشەکە دەبینیت.",
      ar: "الموقع أسرع من نظام كامل. نتفق على المواعيد قبل أن نبدأ، وتشوف الشغل خطوة بخطوة.",
      en: "A website is faster than a full system. We agree on the dates before we start, and you see the work step by step.",
    },
  },
  {
    q: { ckb: "دوای تەواوبوون چی؟", ar: "وماذا بعد التسليم؟", en: "What happens after it's delivered?" },
    a: {
      ckb: "بەجێت ناهێڵین. ستافەکەت فێر دەکەین، کێشە هەبێت چاکی دەکەین، و کە بزنسەکەت گەورەتر بوو، هەرچیت پێویست بێت بۆت زیاد دەکەین.",
      ar: "لا نتركك. ندرّب موظفيك، نصلّح أي مشكلة، ونضيف ما تحتاجه كلما كبر شغلك.",
      en: "We stay with you. We train your staff, fix problems, and add what you need as your business grows.",
    },
  },
  {
    q: {
      ckb: "ئەگەر ئینتەرنێت نەبوو کار دەکات؟",
      ar: "يعمل بدون إنترنت؟",
      en: "Does it work without internet?",
    },
    a: {
      ckb: "دەکرێت. چەند سیستەمێکمان هەیە بەبێ ئینتەرنێت لەسەر کۆمپیوتەری خۆت کار دەکەن، وەک سیستەمی ئۆفیسی زەوی، کلینیکی ئاژەڵ و حیسابی کرێ. چۆنت پێ باشە، وای دەکەین.",
      ar: "نعم، ممكن. عندنا أنظمة تعمل بدون إنترنت تماماً على حاسبتك، مثل نظام مكتب الأراضي والعيادة البيطرية ومتابعة الإيجارات. أنت تختار ما يناسبك.",
      en: "It can. Several of our systems run fully offline on your own computers, like the ones for a land office, a vet clinic and a rent tracker. You choose what fits you.",
    },
  },
  {
    q: { ckb: "بە کوردی و عەرەبی هەیە؟", ar: "موجود بالكردي والعربي؟", en: "Is it in Kurdish and Arabic?" },
    a: {
      ckb: "بەڵێ. هەرچی دروستی دەکەین بە کوردی، عەرەبی و ئینگلیزی کار دەکات، و ژمارەکانیش بە 0–9 دەنووسرێن.",
      ar: "نعم. كل ما نبنيه يعمل بالكردية والعربية والإنجليزية، والأرقام تُكتب 0–9.",
      en: "Yes. Everything we build works in Kurdish, Arabic and English, right to left where needed, with the digits 0–9.",
    },
  },
  {
    q: { ckb: "زانیارییەکانم پارێزراون؟", ar: "بياناتي بأمان؟", en: "Is my data safe?" },
    a: {
      ckb: "بەڵێ. هەر کەسە تەنها ئەوە دەبینێت کە پەیوەندی بە ئیشی خۆیەوە هەیە، هەر گۆڕانکارییەک بکرێت تۆمار دەبێت، و بەردەوام Backup لە شوێنێکی جیا لە سێرڤەرەکەت هەڵدەگرین.",
      ar: "نعم. كل شخص يشوف فقط ما يخص شغله، وكل تغيير يتسجّل، ونحفظ Backup بشكل منتظم في مكان منفصل عن السيرفر.",
      en: "Each person sees only what their role allows, every change is recorded, and we keep regular backups away from your server.",
    },
  },
  {
    q: {
      ckb: "کامێرا و نێتۆرکیش دادەنێن؟",
      ar: "تركّبون كاميرات وشبكات أيضاً؟",
      en: "Do you also install cameras and networks?",
    },
    a: {
      ckb: "بەڵێ، هەمووی هەر یەک تیم دەیکات: کامێرای 8K و 12K، Wi-Fi، نێتۆرک و سێرڤەر، لەگەڵ سیستەمەکەش.",
      ar: "نعم، فريق واحد يعمل كل شيء: كاميرات 8K و12K، وWi-Fi، والشبكات والسيرفرات، مع النظام نفسه.",
      en: "Yes, one team for all of it: CCTV with 8K and 12K cameras, Wi-Fi, networks and servers, together with the software.",
    },
  },
  {
    q: {
      ckb: "دەتوانم سەرەتا تاقی بکەمەوە؟",
      ar: "أقدر أجرّب أولاً؟",
      en: "Can I try something first?",
    },
    a: {
      ckb: "بەڵێ. هەندێک لە سیستەمەکانمان دیمۆیان هەیە. بە دڵی خۆت تاقییان بکەرەوە، زانیارییەکانی ناویان ڕاستەقینە نین.",
      ar: "نعم. بعض أنظمتنا لها ديمو ببيانات غير حقيقية. جرّبها بنفسك.",
      en: "Yes. Some of our systems have live demos with made-up data. Try them yourself.",
    },
    link: {
      label: {
        ckb: "پڕۆژە و دیمۆکان ببینە",
        ar: "شوف المشاريع والديمو",
        en: "See projects and demos",
      },
      path: "/work/more",
    },
  },
  {
    q: { ckb: "لە کوێن؟", ar: "أين أنتم؟", en: "Where do you work?" },
    a: {
      ckb: "لە سلێمانی، هەولێر و بەغداین، و لەگەڵ بزنسەکانی هەموو عێراق کار دەکەین.",
      ar: "نحن في السليمانية وأربيل وبغداد، ونشتغل مع أصحاب الأعمال في كل العراق.",
      en: "We're in Slemani, Erbil and Baghdad, and work with businesses across Iraq.",
    },
  },
];
