import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./icons";

/**
 * Round WhatsApp button for phones and tablets, fixed in the bottom start corner. It slides in once
 * the hero is off screen and hides while the contact section is on screen (the end-of-body script
 * sets html[data-wa]). No JavaScript, no button: the page's other WhatsApp buttons still work.
 */
export function FloatingWhatsApp({ label, message }: { label: string; message: string }) {
  return (
    <a
      href={whatsappLink(site.whatsapp, message)}
      target="_blank"
      rel="noopener"
      aria-label={label}
      title={label}
      data-umami-event="whatsapp_click"
      data-umami-event-source="float"
      className="wa-float fixed start-4 bottom-4 z-30 size-14 place-items-center rounded-full bg-accent text-bg shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:bg-text"
    >
      <ChatIcon size={26} />
    </a>
  );
}
