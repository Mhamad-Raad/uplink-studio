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
    { ckb: "بەغدا", ar: "بغداد", en: "Baghdad" },
  ],
  heroTags: [
    { label: { ckb: "Factory system", ar: "Factory system", en: "Factory system" }, color: "live" },
    { label: { ckb: "Live orders", ar: "Live orders", en: "Live orders" }, color: "warn" },
    { label: { ckb: "CCTV on phone", ar: "CCTV on phone", en: "CCTV on phone" }, color: "accent" },
    { label: { ckb: "بیرۆکەکەی تۆ", ar: "فكرتك", en: "Your idea" }, color: "text" },
  ],
};
