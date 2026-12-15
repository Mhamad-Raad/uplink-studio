import type { ReactNode } from "react";
import { site } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, PhoneIcon } from "./icons";

/** Where a button sits, for analytics (`whatsapp_click` / `call_click` + source). */
export type Source =
  | "nav"
  | "menu"
  | "hero"
  | "contact"
  | "float"
  | "not-found"
  | "case-study"
  | "faq"
  | "form-fallback"
  | `picker-${string}`;

type Size = "md" | "lg" | "xl";

const sizes: Record<Size, string> = {
  md: "min-h-12 gap-2.5 px-5 text-base",
  lg: "min-h-15 gap-2.5 px-7 text-lg",
  xl: "min-h-17 gap-3 px-9 text-xl",
};

const base =
  "inline-flex items-center justify-center rounded-full font-bold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

type Props = {
  source: Source;
  children: ReactNode;
  size?: Size;
  className?: string;
};

/** Primary lead button. Opens a WhatsApp chat with a pre-written message in the visitor's language. */
export function WhatsAppButton({
  source,
  message,
  children,
  size = "lg",
  icon = true,
  className = "",
}: Props & { message: string; icon?: boolean }) {
  return (
    <a
      href={whatsappLink(site.whatsapp, message)}
      target="_blank"
      rel="noopener"
      data-umami-event="whatsapp_click"
      data-umami-event-source={source}
      className={`${base} ${sizes[size]} bg-accent text-bg hover:bg-text ${className}`}
    >
      {icon && <ChatIcon size={size === "xl" ? 24 : 20} />}
      {children}
    </a>
  );
}

/** `tel:` link, sits beside WhatsApp. */
export function CallButton({ source, children, size = "lg", className = "" }: Props) {
  return (
    <a
      href={telLink(site.phone)}
      data-umami-event="call_click"
      data-umami-event-source={source}
      className={`${base} ${sizes[size]} border border-line-strong bg-bg/50 font-medium text-text hover:border-accent ${className}`}
    >
      <PhoneIcon size={size === "xl" ? 22 : 18} />
      {children}
    </a>
  );
}
