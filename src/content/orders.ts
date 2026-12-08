import type { Order } from "@/lib/schemas";

/** Demo orders for the restaurant card and the live card. Not real data. */
export const orders = [
  {
    table: { ckb: "مێزی 4", ar: "طاولة 4", en: "Table 4" },
    items: { ckb: "2× کەباب، 1× دۆڵمە", ar: "2× كباب، 1× دولمة", en: "2× Kebab, 1× Dolma" },
  },
  {
    table: { ckb: "مێزی 7", ar: "طاولة 7", en: "Table 7" },
    items: { ckb: "3× چا، 1× کونافە", ar: "3× شاي، 1× كنافة", en: "3× Tea, 1× Kunafa" },
  },
  {
    table: { ckb: "بردنەوە", ar: "سفري", en: "Takeaway" },
    items: { ckb: "1× برنج، 2× دۆ", ar: "1× برياني، 2× لبن", en: "1× Biryani, 2× Ayran" },
  },
  {
    table: { ckb: "مێزی 2", ar: "طاولة 2", en: "Table 2" },
    items: { ckb: "1× قاپی گرێڵ", ar: "1× طبق مشاوي", en: "1× Grill platter" },
  },
  {
    table: { ckb: "مێزی 9", ar: "طاولة 9", en: "Table 9" },
    items: { ckb: "2× شاورمە، 2× شۆربا", ar: "2× شاورما، 2× شوربة", en: "2× Shawarma, 2× Soup" },
  },
  {
    table: { ckb: "گەیاندن", ar: "توصيل", en: "Delivery" },
    items: { ckb: "4× بەرگر، 4× کۆلا", ar: "4× برغر، 4× كولا", en: "4× Burger, 4× Cola" },
  },
] satisfies Order[];
