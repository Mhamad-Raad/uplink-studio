import type { FaqItem } from "@/lib/schemas";

/** Questions people ask before they message. Facts only; no prices or promises the owner has not made. */
export const faq: FaqItem[] = [
  {
    q: { ckb: "چەندی تێدەچێت؟", ar: "كم التكلفة؟", en: "How much does it cost?" },
    a: {
      ckb: "بەپێی پێویستی کارەکەت دەگۆڕێت. سەرەتا گوێ لە شێوازی کارەکەت دەگرین، پاشان پێش دەستپێکردن یەک نرخی ڕوونت پێدەڵێین. دواتر هیچ شتێکی چاوەڕواننەکراو نییە.",
      ar: "تختلف حسب ما يحتاجه عملك. نستمع أولاً لطريقة عملك، ثم نعطيك سعراً واحداً واضحاً قبل أن نبدأ. لا مفاجآت لاحقاً.",
      en: "It depends on what your business needs. We first listen to how you work, then give you one clear price before anything starts. No surprises later.",
    },
  },
  {
    q: { ckb: "چەند دەخایەنێت؟", ar: "كم يستغرق العمل؟", en: "How long does it take?" },
    a: {
      ckb: "ماڵپەڕ خێراترە لە سیستەمێکی تەواو. پێش دەستپێکردن لەسەر کاتەکان ڕێک دەکەوین، و هەنگاو بە هەنگاو کارەکە دەبینیت.",
      ar: "الموقع أسرع من نظام كامل. نتفق على المواعيد قبل أن نبدأ، وترى العمل خطوة بخطوة.",
      en: "A website is faster than a full system. We agree on the dates before we start, and you see the work step by step.",
    },
  },
  {
    q: { ckb: "دوای تەواوبوون چی دەبێت؟", ar: "ماذا بعد التسليم؟", en: "What happens after it's delivered?" },
    a: {
      ckb: "لەگەڵت دەمێنینەوە. کارمەندەکانت فێر دەکەین، کێشەکان چاک دەکەین، و هەرچی پێویستت بێت زیادی دەکەین کاتێک کارەکەت گەورە دەبێت.",
      ar: "نبقى معك. ندرّب موظفيك، ونصلح المشكلات، ونضيف ما تحتاجه كلما كبر عملك.",
      en: "We stay with you. We train your staff, fix problems, and add what you need as your business grows.",
    },
  },
  {
    q: { ckb: "بێ ئینتەرنێت کار دەکات؟", ar: "هل يعمل دون إنترنت؟", en: "Does it work without internet?" },
    a: {
      ckb: "دەتوانێت. چەند سیستەمێکمان بە تەواوی بێ ئینتەرنێت لەسەر کۆمپیوتەرەکانی خۆت کار دەکەن، وەک ئەوانەی ئۆفیسی زەوی، کلینیکی ڤێتێرنەری و بەدواداچوونی کرێ. تۆ ئەوە هەڵدەبژێریت کە بۆت گونجاوە.",
      ar: "يمكن ذلك. عدة أنظمة لدينا تعمل دون إنترنت تماماً على حواسيبك، مثل أنظمة مكتب الأراضي والعيادة البيطرية ومتابعة الإيجارات. أنت تختار ما يناسبك.",
      en: "It can. Several of our systems run fully offline on your own computers, like the ones for a land office, a vet clinic and a rent tracker. You choose what fits you.",
    },
  },
  {
    q: { ckb: "بە کوردی و عەرەبییە؟", ar: "هل هو بالكردية والعربية؟", en: "Is it in Kurdish and Arabic?" },
    a: {
      ckb: "بەڵێ. هەرچی دروستی دەکەین بە کوردی، عەرەبی و ئینگلیزی کار دەکات، لە ڕاستەوە بۆ چەپ لە شوێنی پێویست، و ژمارەکان بە 0–9.",
      ar: "نعم. كل ما نبنيه يعمل بالكردية والعربية والإنجليزية، من اليمين إلى اليسار حيث يلزم، وبالأرقام 0–9.",
      en: "Yes. Everything we build works in Kurdish, Arabic and English, right to left where needed, with the digits 0–9.",
    },
  },
  {
    q: { ckb: "داتاکانم پارێزراون؟", ar: "هل بياناتي آمنة؟", en: "Is my data safe?" },
    a: {
      ckb: "هەر کەسێک تەنها ئەوە دەبینێت کە ڕۆڵەکەی ڕێگەی پێدەدات، هەموو گۆڕانکارییەک تۆمار دەکرێت، و باکئەپی بەردەوام لە شوێنێکی جیا لە سێرڤەرەکەت هەڵدەگرین.",
      ar: "يرى كل شخص ما يسمح به دوره فقط، ويُسجَّل كل تغيير، ونجهّز نسخاً احتياطية منتظمة تُحفظ بعيداً عن خادمك.",
      en: "Each person sees only what their role allows, every change is recorded, and we keep regular backups away from your server.",
    },
  },
  {
    q: {
      ckb: "کامێرا و تۆڕیش دادەنێن؟",
      ar: "هل تركّبون الكاميرات والشبكات أيضاً؟",
      en: "Do you also install cameras and networks?",
    },
    a: {
      ckb: "بەڵێ، یەک تیم بۆ هەمووی: CCTV بە کامێرای 8K و 12K، وایفای، تۆڕ و سێرڤەر، لەگەڵ سۆفتوێرەکە.",
      ar: "نعم، فريق واحد لكل شيء: CCTV بكاميرات 8K و12K، والواي فاي والشبكات والخوادم، مع البرنامج.",
      en: "Yes, one team for all of it: CCTV with 8K and 12K cameras, Wi-Fi, networks and servers, together with the software.",
    },
  },
  {
    q: {
      ckb: "دەتوانم سەرەتا تاقی بکەمەوە؟",
      ar: "هل يمكنني التجربة أولاً؟",
      en: "Can I try something first?",
    },
    a: {
      ckb: "بەڵێ. هەندێک لە سیستەمەکانمان دیمۆی ڕاستەوخۆیان هەیە بە داتای نموونە. خۆت تاقییان بکەرەوە.",
      ar: "نعم. لبعض أنظمتنا نسخ تجريبية مباشرة ببيانات وهمية. جرّبها بنفسك.",
      en: "Yes. Some of our systems have live demos with made-up data. Try them yourself.",
    },
    link: {
      label: {
        ckb: "پڕۆژەکان و دیمۆکان ببینە",
        ar: "شاهد المشاريع والنسخ التجريبية",
        en: "See projects and demos",
      },
      path: "/work/more",
    },
  },
  {
    q: { ckb: "لە کوێ کار دەکەن؟", ar: "أين تعملون؟", en: "Where do you work?" },
    a: {
      ckb: "لە سلێمانی و هەولێرین و لەگەڵ کارەکانی سەرانسەری هەرێمی کوردستان کار دەکەین.",
      ar: "مقرّنا في السليمانية وأربيل، ونعمل مع الأعمال في أنحاء إقليم كوردستان.",
      en: "We're based in Slemani and Erbil, and work with businesses across the Kurdistan Region.",
    },
  },
];
