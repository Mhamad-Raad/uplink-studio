import { z } from "zod";

/** Text in all three languages. Kurdish first. */
export const L10n = z.object({
  ckb: z.string().min(1),
  ar: z.string().min(1),
  en: z.string().min(1),
});
export type L10n = z.infer<typeof L10n>;

export const IndustryId = z.enum(["factory", "restaurant", "clinic", "shop", "school", "property", "other"]);
export type IndustryId = z.infer<typeof IndustryId>;

export const Industry = z.object({
  id: IndustryId,
  label: L10n,
  problem: L10n,
  builds: z.array(L10n).length(4),
  /** Proof chip text, only when we have real proof. */
  proof: L10n.optional(),
  /** Slug of a real project, if any. */
  proofProject: z.string().optional(),
  whatsappMessage: L10n,
});
export type Industry = z.infer<typeof Industry>;

export const Project = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  client: L10n,
  /** Card label, e.g. "FACTORY". */
  label: L10n,
  /** Card tag, e.g. "TAILORED". */
  tag: L10n.optional(),
  industry: IndustryId,
  kind: z.enum(["software", "network", "app", "web"]),
  headlineNumber: L10n.optional(),
  summary: L10n,
  problem: L10n,
  built: z.array(L10n).min(1),
  result: L10n.optional(),
  images: z.array(z.object({ src: z.string().startsWith("/img/"), alt: L10n })),
  /** Public demo with made-up data, linked from the case study. */
  demo: z
    .object({
      url: z.string().url().startsWith("https://"),
      /** A shared, low-rights demo login (the demo resets every night). */
      email: z.string().email(),
      password: z.string(),
    })
    .optional(),
  featured: z.boolean(),
  order: z.number().int(),
  /** Never store the permission message itself in the repo. */
  permission: z.enum(["named", "anonymous"]),
});
export type Project = z.infer<typeof Project>;

export const Step = z.object({ n: z.string(), title: L10n, text: L10n });
export type Step = z.infer<typeof Step>;

export const Service = z.object({
  n: z.string(),
  group: z.enum(["build", "connect"]),
  title: L10n,
  text: L10n,
});
export type Service = z.infer<typeof Service>;

export const FaqItem = z.object({
  q: L10n,
  a: L10n,
  /** Optional link inside the site, e.g. "/work/more" (the locale is added). */
  link: z.object({ label: L10n, path: z.string().startsWith("/") }).optional(),
});
export type FaqItem = z.infer<typeof FaqItem>;

/** What a client told us, kept true to their words. No names until they give written permission. */
export const Quote = z.object({ text: L10n, who: L10n });
export type Quote = z.infer<typeof Quote>;

export const MoreProject = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: L10n,
  summary: L10n,
  features: z.array(L10n).min(1),
  tech: z.array(z.string()).min(1),
  /** Public demos with made-up data. */
  demos: z.array(z.object({ label: L10n, url: z.string().url().startsWith("https://") })),
});
export type MoreProject = z.infer<typeof MoreProject>;

export const ToolGroup = z.object({
  id: z.enum(["software", "servers", "ai"]),
  tools: z
    .array(
      z.object({
        name: z.string(),
        icon: z.string(),
        /** What we use it for, in a few words. English in every language (owner's choice). */
        use: z.string().min(1),
      }),
    )
    .min(1),
});
export type ToolGroup = z.infer<typeof ToolGroup>;

export const Fact = z.object({ n: z.number().int(), title: L10n, text: L10n });
export type Fact = z.infer<typeof Fact>;

export const Order = z.object({ table: L10n, items: L10n });
export type Order = z.infer<typeof Order>;

const e164 = z.string().regex(/^\+[1-9][0-9]{7,14}$/);

export const Site = z.object({
  name: z.string(),
  phone: e164,
  whatsapp: e164,
  email: z.string().email(),
  cities: z.array(L10n),
  heroTags: z.array(z.object({ label: L10n, color: z.enum(["live", "warn", "accent", "text"]) })).length(4),
});
export type Site = z.infer<typeof Site>;
