import type { ComponentType } from "react";
import type { Locale } from "@/i18n/routing";

type Loader = () => Promise<{ default: ComponentType }>;

/** Long case-study text, one MDX file per language. Projects without an entry show only projects.ts data. */
export const caseStudyBodies: Record<string, Record<Locale, Loader>> = {
  "water-factory": {
    ckb: () => import("./water-factory.ckb.mdx"),
    ar: () => import("./water-factory.ar.mdx"),
    en: () => import("./water-factory.en.mdx"),
  },
  "restaurant-order-system": {
    ckb: () => import("./restaurant-order-system.ckb.mdx"),
    ar: () => import("./restaurant-order-system.ar.mdx"),
    en: () => import("./restaurant-order-system.en.mdx"),
  },
  clinic: {
    ckb: () => import("./clinic.ckb.mdx"),
    ar: () => import("./clinic.ar.mdx"),
    en: () => import("./clinic.en.mdx"),
  },
  "perfume-boutique": {
    ckb: () => import("./perfume-boutique.ckb.mdx"),
    ar: () => import("./perfume-boutique.ar.mdx"),
    en: () => import("./perfume-boutique.en.mdx"),
  },
};
