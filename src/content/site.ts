import type { Site } from "@/lib/schemas";

export const site: Site = {
  name: "Uplink Studio",
  // [PLACEHOLDER: real business phone number]
  phone: "+9647000000000",
  // [PLACEHOLDER: real business WhatsApp number]
  whatsapp: "+9647000000000",
  // [PLACEHOLDER: real business email, hello@<domain>]
  email: "hello@example.com",
  cities: [
    { ckb: "سلێمانی", ar: "السليمانية", en: "Slemani" },
    { ckb: "هەولێر", ar: "أربيل", en: "Erbil" },
  ],
  heroTags: [
    { label: { ckb: "سیستەمی کارگە", ar: "نظام المصنع", en: "Factory system" }, color: "live" },
    { label: { ckb: "داواکاری ڕاستەوخۆ", ar: "طلبات مباشرة", en: "Live orders" }, color: "warn" },
    { label: { ckb: "کامێرا لە مۆبایل", ar: "كاميرات بالهاتف", en: "CCTV on phone" }, color: "accent" },
    { label: { ckb: "بیرۆکەی تۆ", ar: "فكرتك", en: "Your idea" }, color: "text" },
  ],
};
