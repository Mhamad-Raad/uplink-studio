import type { Site } from "@/lib/schemas";

export const site: Site = {
  name: "Uplink Studio",
  phone: "+9647701844913",
  whatsapp: "+9647701844913",
  // Until the domain is bought; then hello@<domain>.
  email: "hamaraad883@gmail.com",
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
