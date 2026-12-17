"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { LANG_KEY, languages, switchPath } from "@/i18n/languages";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { LogoMark } from "./Logo";

export type NavLabels = {
  label: string;
  home: string;
  links: { n: string; id: string; label: string }[];
  talk: string;
  talkMessage: string;
  whatsapp: string;
  call: string;
  menuOpen: string;
  menuClose: string;
  language: string;
};

function LanguageSwitch({ locale, variant }: { locale: Locale; variant: "list" | "menu" }) {
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <>
      {languages.map((l) => {
        const current = l.locale === locale;
        return (
          <a
            key={l.locale}
            href={switchPath(pathname, l.locale)}
            lang={l.locale}
            hrefLang={l.hrefLang}
            aria-current={current ? "true" : undefined}
            data-umami-event={current ? undefined : "language_switch"}
            data-umami-event-to={current ? undefined : l.locale}
            onClick={() => {
              try {
                localStorage.setItem(LANG_KEY, l.locale);
              } catch {}
            }}
            className={
              variant === "list"
                ? "lang-item"
                : `inline-flex min-h-12 items-center rounded-full border px-4 no-underline ${current ? "border-line bg-line text-text" : "border-line-strong text-text-2"}`
            }
          >
            {l.name}
            {variant === "list" && current && (
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            )}
          </a>
        );
      })}
    </>
  );
}

/** Desktop: one button with the current language; the others open in a small list. */
function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const current = languages.find((l) => l.locale === locale) ?? languages[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onFocus = (e: FocusEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  return (
    <div ref={root} className="relative hidden nav:block">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="lang-list"
        onClick={() => setOpen(!open)}
        className="lang-btn"
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        <span lang={current.locale}>{current.name}</span>
        <span className="sr-only">({label})</span>
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lang-chevron"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div id="lang-list" hidden={!open} className="lang-list">
        <LanguageSwitch locale={locale} variant="list" />
      </div>
    </div>
  );
}

export function Navbar({ locale, labels }: { locale: Locale; labels: NavLabels }) {
  const [open, setOpen] = useState(false);
  const pill = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  const close = useCallback((focusBurger = true) => {
    setOpen(false);
    if (focusBurger) burger.current?.focus();
  }, []);

  // Escape closes; Tab stays inside the open menu (focus trap).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !pill.current) return;
      const items = [...pill.current.querySelectorAll<HTMLElement>("a[href], button")].filter(
        (el) => el.offsetParent !== null,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    const onResize = () => window.matchMedia("(min-width: 67.5rem)").matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const home = `/${locale}`;

  return (
    <header className="sticky top-0 z-20 px-[clamp(12px,3vw,32px)] pt-3.5">
      <div
        ref={pill}
        className="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 rounded-[28px] border border-[#2e2a3a] bg-[rgba(23,21,31,0.72)] py-2 ps-[18px] pe-2 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-[16px] backdrop-saturate-[1.4]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span className="scroll-progress" />
        </span>
        <a href={`${home}#top`} className="flex min-h-11 items-center gap-3 no-underline">
          <LogoMark />
          <span
            dir="ltr"
            className="text-[19px] font-bold tracking-[-0.5px] [font-family:var(--font-grotesk)]"
          >
            Uplink
            <span className="ms-2 hidden font-mono text-[11px] font-medium tracking-[3px] text-text-4 phone:inline">
              STUDIO
            </span>
          </span>
          <span className="sr-only">{labels.home}</span>
        </a>

        <nav aria-label={labels.label} className="hidden items-center gap-0.5 text-[15px] nav:flex">
          {labels.links.map((l) => (
            <a
              key={l.id}
              href={`${home}#${l.id}`}
              className="flex min-h-11 items-center gap-2 rounded-full px-4 no-underline transition-colors hover:bg-line"
            >
              <span className="font-mono text-[11px] text-accent">{l.n}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageMenu locale={locale} label={labels.language} />
          <WhatsAppButton
            source="nav"
            message={labels.talkMessage}
            size="md"
            icon={false}
            className="gap-2.5 py-1.5 ps-[18px] pe-1.5"
          >
            {labels.talk}
            <span className="flex size-9 items-center justify-center rounded-full bg-bg text-text">
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" />
              </svg>
            </span>
          </WhatsAppButton>
          <button
            ref={burger}
            type="button"
            aria-label={open ? labels.menuClose : labels.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-bg nav:hidden"
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          className="basis-full flex-col gap-0.5 border-t border-[#2e2a3a] pt-2.5 pb-3.5 pe-2.5 nav:hidden! [&:not([hidden])]:flex"
        >
          {labels.links.map((l) => (
            <a
              key={l.id}
              href={`${home}#${l.id}`}
              onClick={() => close(false)}
              className="flex items-baseline gap-3.5 border-b border-[#24222c] px-1.5 py-3.5 text-[26px] font-bold no-underline"
            >
              <span className="font-mono text-[13px] font-medium text-accent">{l.n}</span>
              {l.label}
            </a>
          ))}
          <div
            role="group"
            aria-label={labels.language}
            className="mt-3 flex flex-wrap gap-2 font-mono text-[15px]"
          >
            <LanguageSwitch locale={locale} variant="menu" />
          </div>
          <div className="mt-4 grid gap-2.5 phone:grid-cols-2">
            <WhatsAppButton source="menu" message={labels.talkMessage}>
              {labels.whatsapp}
            </WhatsAppButton>
            <CallButton source="menu">{labels.call}</CallButton>
          </div>
        </div>
      </div>
    </header>
  );
}
