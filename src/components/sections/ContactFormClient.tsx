"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/routing";
import { normalizePhone } from "@/lib/phone";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "@/components/ui/icons";

export type FormLabels = Record<
  | "title"
  | "name"
  | "phone"
  | "phoneHint"
  | "business"
  | "choose"
  | "need"
  | "needHint"
  | "city"
  | "optional"
  | "cityOther"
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

const field =
  "mt-2 block w-full rounded-chip border border-line-strong bg-bg px-4 py-3.5 text-lg text-text placeholder:text-text-4 focus:border-accent";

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
      className="mx-auto mt-16 grid max-w-[760px] gap-5 rounded-panel border border-line bg-surface p-[clamp(20px,3vw,36px)] text-start"
    >
      <h3 id="form-title" className="text-2xl font-bold">
        {t.title}
      </h3>
      {/* Honeypot: hidden from people and screen readers; bots fill it. */}
      <label className="sr-only" aria-hidden="true">
        {t.honeypot}
        <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
      <div className="grid gap-5 phone:grid-cols-2">
        <label className="block">
          <span className="font-medium">{t.name}</span>
          <input name="name" required maxLength={80} autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="font-medium">{t.phone}</span>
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
            className={`${field} text-start`}
          />
        </label>
      </div>
      <div className="grid gap-5 phone:grid-cols-2">
        <label className="block">
          <span className="font-medium">{t.business}</span>
          <select name="business" required defaultValue="" className={field}>
            <option value="" disabled>
              {t.choose}
            </option>
            {businesses.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-medium">
            {t.city} <span className="text-text-4">({t.optional})</span>
          </span>
          <select name="city" defaultValue="" className={field}>
            <option value="">{t.choose}</option>
            {cities.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="font-medium">{t.need}</span>
        <textarea
          name="need"
          required
          maxLength={500}
          rows={4}
          aria-describedby="need-hint"
          className={field}
        />
        <span id="need-hint" className="mt-1.5 block text-sm text-text-3">
          {t.needHint}
        </span>
      </label>
      <div ref={widget} />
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
      <div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-14 rounded-full bg-accent px-8 text-lg font-bold text-bg hover:bg-text disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
