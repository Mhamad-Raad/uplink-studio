"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { normalizePhone } from "@/lib/phone";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, SendIcon } from "@/components/ui/icons";
import { formatNumber } from "@/lib/format";

export type FormLabels = Record<
  | "title"
  | "name"
  | "phone"
  | "phoneHint"
  | "email"
  | "business"
  | "choose"
  | "need"
  | "needHint"
  | "city"
  | "optional"
  | "cityOther"
  | "cityWhich"
  | "submit"
  | "sending"
  | "sentTitle"
  | "sentLead"
  | "failedTitle"
  | "failedLead"
  | "failedCta"
  | "phoneInvalid"
  | "honeypot",
  string
>;

type Option = { value: string; label: string };
type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

// Cloudflare's always-pass test key when no real key is configured (local, CI). The server still
// needs a real secret, so a missing production key fails safely into the WhatsApp fallback.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";
const TURNSTILE_JS = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const MAX_NEED = 500;

/** Small numbered mono label, like the nav. The number is decoration only. */
function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <span className="form-label">
      <span aria-hidden="true" className="form-label-n">
        {n}
      </span>
      {children}
    </span>
  );
}

/** One-tap choices instead of a dropdown: real radio inputs styled as pills. */
function Chips({
  name,
  legend,
  options,
  required,
  onPick,
  children,
}: {
  name: string;
  legend: ReactNode;
  options: Option[];
  required?: boolean;
  onPick?: (value: string) => void;
  children?: ReactNode;
}) {
  return (
    <fieldset className="form-field">
      <legend className="contents">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="form-chip">
            <input
              type="radio"
              name={name}
              value={o.value}
              required={required}
              onChange={onPick && (() => onPick(o.value))}
              className="sr-only"
            />
            <span aria-hidden="true" className="form-chip-dot" />
            {o.label}
          </label>
        ))}
      </div>
      {children}
    </fieldset>
  );
}

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactFormClient({
  locale,
  labels: t,
  fallbackTemplate,
  whatsapp,
  businesses,
  cities,
}: {
  locale: Locale;
  labels: FormLabels;
  fallbackTemplate: string;
  whatsapp: string;
  businesses: Option[];
  cities: Option[];
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [fallback, setFallback] = useState("");
  const [needLen, setNeedLen] = useState(0);
  const [city, setCity] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const widget = useRef<HTMLDivElement>(null);
  const token = useRef<{ value: string; wait?: (v: string) => void }>({ value: "" });

  // Load Turnstile only when the form comes near the screen, so it costs nothing up top.
  useEffect(() => {
    const el = form.current;
    if (!el) return;
    let started = false;
    const start = () => {
      if (started || !widget.current) return;
      started = true;
      const render = () =>
        window.turnstile?.render(widget.current!, {
          sitekey: SITE_KEY,
          theme: "dark",
          appearance: "interaction-only",
          language: locale === "ckb" ? "auto" : locale,
          callback: (v: string) => {
            token.current.value = v;
            token.current.wait?.(v);
          },
          "expired-callback": () => (token.current.value = ""),
        });
      if (window.turnstile) return render();
      const s = document.createElement("script");
      s.src = TURNSTILE_JS;
      s.async = true;
      s.onload = render;
      document.head.appendChild(s);
    };
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && start(), {
      rootMargin: "600px 0px",
    });
    io.observe(el);
    el.addEventListener("focusin", start, { once: true });
    return () => io.disconnect();
  }, [locale]);

  const waitForToken = () =>
    token.current.value
      ? Promise.resolve(token.current.value)
      : new Promise<string>((resolve) => {
          token.current.wait = resolve;
          setTimeout(() => resolve(""), 8000);
        });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const data = Object.fromEntries(new FormData(f)) as Record<string, string>;
    const phone = f.elements.namedItem("phone") as HTMLInputElement;
    if (!normalizePhone(data.phone ?? "")) {
      phone.setCustomValidity(t.phoneInvalid);
      phone.reportValidity();
      return;
    }
    setStatus("sending");
    const text = fallbackTemplate.replace("{name}", data.name ?? "").replace("{need}", data.need ?? "");
    setFallback(whatsappLink(whatsapp, text));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale, token: await waitForToken() }),
      });
      const ok = res.ok && ((await res.json()) as { ok?: boolean }).ok === true;
      setStatus(ok ? "sent" : "failed");
      window.umami?.track(ok ? "form_sent" : "form_failed", ok ? {} : { status: String(res.status) });
    } catch {
      setStatus("failed");
      window.umami?.track("form_failed", { status: "network" });
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="mx-auto mt-16 max-w-[760px] rounded-panel border border-live/40 bg-surface p-[clamp(20px,3vw,36px)] text-start"
      >
        <p className="text-2xl font-bold">{t.sentTitle}</p>
        <p className="mt-2 text-lg text-text-2">{t.sentLead}</p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      aria-labelledby="form-title"
      data-reveal=""
      className="contact-form spot mx-auto mt-16 grid max-w-[820px] gap-7 p-[clamp(22px,3.4vw,44px)] text-start"
    >
      <h3 id="form-title" className="text-[clamp(24px,2.4vw,32px)] font-bold tracking-tight">
        {t.title}
      </h3>
      {/* Honeypot: hidden from people and screen readers; bots fill it. */}
      <label className="sr-only" aria-hidden="true">
        {t.honeypot}
        <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
      <div className="grid gap-7 phone:grid-cols-2">
        <label className="form-field">
          <Label n="01">{t.name}</Label>
          <input name="name" required maxLength={80} autoComplete="name" className="form-input" />
        </label>
        <label className="form-field">
          <Label n="02">{t.phone}</Label>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            required
            maxLength={40}
            autoComplete="tel"
            placeholder={t.phoneHint}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            className="form-input text-start"
          />
        </label>
        <label className="form-field phone:col-span-2">
          <Label n="03">
            {t.email} <span className="form-optional">({t.optional})</span>
          </Label>
          <input
            name="email"
            type="email"
            inputMode="email"
            dir="ltr"
            maxLength={120}
            autoComplete="email"
            placeholder="name@example.com"
            className="form-input text-start"
          />
        </label>
      </div>
      <Chips name="business" required legend={<Label n="04">{t.business}</Label>} options={businesses} />
      <Chips
        name="city"
        legend={
          <Label n="05">
            {t.city} <span className="form-optional">({t.optional})</span>
          </Label>
        }
        options={cities}
        onPick={setCity}
      >
        {city === "other" && (
          <input
            name="cityOther"
            maxLength={60}
            autoComplete="address-level2"
            aria-label={t.cityWhich}
            placeholder={t.cityWhich}
            className="form-input"
          />
        )}
      </Chips>
      <label className="form-field">
        <Label n="06">{t.need}</Label>
        <span className="form-area">
          <textarea
            name="need"
            required
            maxLength={MAX_NEED}
            rows={4}
            aria-describedby="need-hint"
            onInput={(e) => setNeedLen(e.currentTarget.value.length)}
            className="form-input"
          />
          <span aria-hidden="true" className="form-count" data-near={needLen > MAX_NEED * 0.9 || undefined}>
            {formatNumber(locale, needLen)}/{formatNumber(locale, MAX_NEED)}
          </span>
        </span>
        <span id="need-hint" className="mt-2 block text-sm text-text-3">
          {t.needHint}
        </span>
      </label>
      <div ref={widget} className="empty:hidden" />
      {status === "failed" && (
        <div role="alert" className="rounded-card border border-warn/40 bg-bg p-5">
          <p className="text-lg font-bold">{t.failedTitle}</p>
          <p className="mt-1 text-text-2">{t.failedLead}</p>
          <a
            href={fallback}
            target="_blank"
            rel="noopener"
            data-umami-event="whatsapp_click"
            data-umami-event-source="form-fallback"
            className="mt-4 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-6 font-bold text-bg no-underline hover:bg-text"
          >
            <ChatIcon size={20} />
            {t.failedCta}
          </a>
        </div>
      )}
      <div className="border-t border-line pt-7">
        <button type="submit" disabled={status === "sending"} className="form-submit">
          <span>{status === "sending" ? t.sending : t.submit}</span>
          <span aria-hidden="true" className="form-submit-icon">
            <SendIcon size={19} />
          </span>
        </button>
      </div>
    </form>
  );
}
