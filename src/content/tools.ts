import type { ToolGroup } from "@/lib/schemas";

/** "Tools we work with": only what we really use on client work. Camera brands come later (owner to confirm). */
export const toolGroups: ToolGroup[] = [
  {
    id: "software",
    tools: [
      { name: "React", icon: "react", use: { ckb: "ماڵپەڕ", ar: "مواقع", en: "Websites" } },
      {
        name: "Next.js",
        icon: "nextjs",
        use: { ckb: "ماڵپەڕی خێرا", ar: "مواقع سريعة", en: "Fast websites" },
      },
      {
        name: "TypeScript",
        icon: "typescript",
        use: { ckb: "کۆدی سەلامەتتر", ar: "كود أكثر أماناً", en: "Safer code" },
      },
      { name: "Node.js", icon: "nodejs", use: { ckb: "سێرڤەر", ar: "خوادم", en: "Servers" } },
      {
        name: "NestJS",
        icon: "nestjs",
        use: { ckb: "سیستەمی کار", ar: "أنظمة الأعمال", en: "Business systems" },
      },
      {
        name: "PostgreSQL",
        icon: "postgresql",
        use: { ckb: "داتابەیس", ar: "قواعد البيانات", en: "Databases" },
      },
      {
        name: "Flutter",
        icon: "flutter",
        use: { ckb: "ئەپی مۆبایل", ar: "تطبيقات الهاتف", en: "Phone apps" },
      },
      {
        name: "Laravel",
        icon: "laravel",
        use: { ckb: "فرۆشگای ئۆنلاین", ar: "متاجر إلكترونية", en: "Online shops" },
      },
    ],
  },
  {
    id: "servers",
    tools: [
      {
        name: "Cloudflare",
        icon: "cloudflare",
        use: { ckb: "خێرا و پارێزراو", ar: "سريع وآمن", en: "Fast and safe" },
      },
      { name: "Vercel", icon: "vercel", use: { ckb: "هۆستینگ", ar: "استضافة", en: "Hosting" } },
      { name: "Linux", icon: "linux", use: { ckb: "سێرڤەر", ar: "خوادم", en: "Servers" } },
    ],
  },
  {
    id: "ai",
    tools: [
      { name: "Claude", icon: "claude", use: { ckb: "نووسینی کۆد", ar: "كتابة الكود", en: "Writing code" } },
      {
        name: "ChatGPT",
        icon: "chatgpt",
        use: { ckb: "بیرۆکە و دەق", ar: "أفكار ونصوص", en: "Ideas and text" },
      },
      {
        name: "Gemini",
        icon: "gemini",
        use: { ckb: "گەڕان و وێنە", ar: "بحث وصور", en: "Search and images" },
      },
    ],
  },
];
