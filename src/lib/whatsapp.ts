import { waNumber } from "@/lib/phone";

/** https://wa.me/<digits>?text=<message>. The message says where the visitor came from. */
export function whatsappLink(e164: string, message?: string): string {
  const base = `https://wa.me/${waNumber(e164)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telLink = (e164: string) => `tel:${e164}`;
