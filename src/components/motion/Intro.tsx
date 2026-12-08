import { LogoMark } from "@/components/layout/Logo";

/**
 * Desktop, first-visit intro curtain. Pure CSS (see motion.css): hidden unless the media query
 * matches and the head script has not set data-intro="off". Gone after 1.3 s at most.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-mark">
        <LogoMark size={84} gap={9} />
      </div>
      <p dir="ltr" className="intro-word font-mono text-sm tracking-[8px] text-text-3">
        UPLINK STUDIO
      </p>
    </div>
  );
}
