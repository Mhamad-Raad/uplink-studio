import type { Site } from "@/lib/schemas";

export const site = {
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
  // [PLACEHOLDER: better pill labels, ask the owner]
  heroTags: [
    { label: { ckb: "کارگە", ar: "مصنع", en: "Factory" }, color: "live" },
    { label: { ckb: "چێشتخانە", ar: "مطعم", en: "Restaurant" }, color: "warn" },
    { label: { ckb: "کامێرا", ar: "كاميرات", en: "CCTV" }, color: "accent" },
    { label: { ckb: "بیرۆکەکەت", ar: "فكرتك", en: "Your idea" }, color: "text" },
  ],
} satisfies Site;
