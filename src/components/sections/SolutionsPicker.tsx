"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { ArrowIcon } from "@/components/ui/icons";

export type PickerItem = {
  id: string;
  label: string;
  problem: string;
  builds: string[];
  proof?: { text: string; href?: string };
  whatsappMessage: string;
};

export type PickerLabels = { tablist: string; problem: string; build: string; next: string; ask: string };

/** Accessible tabs (WAI-ARIA): arrows move and select, Home/End jump; arrows follow reading direction. */
export function SolutionsPicker({ items, labels }: { items: PickerItem[]; labels: PickerLabels }) {
  const [index, setIndex] = useState(0);
  // The switch animation only runs after the visitor changes tab, never on first paint.
  const [swapped, setSwapped] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = items[index];

  const select = (i: number) => {
    const n = (i + items.length) % items.length;
    if (n !== index) window.umami?.track("picker_select", { industry: items[n].id });
    setIndex(n);
    setSwapped(true);
    tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (step) select(index + step);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(items.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="spot mt-10 rounded-panel border border-line bg-surface p-[clamp(20px,3vw,36px)]">
      <div role="tablist" aria-label={labels.tablist} onKeyDown={onKey} className="flex flex-wrap gap-2">
        {items.map((it, i) => {
          const on = i === index;
          return (
            <button
              key={it.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${it.id}`}
              aria-selected={on}
              aria-controls="picker-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              className={`min-h-12 cursor-pointer rounded-full border px-5 text-base font-medium transition-colors ${
                on ? "border-accent bg-accent text-bg" : "border-line-strong text-text hover:bg-line"
              }`}
            >
              {it.label}
            </button>
          );
        })}
      </div>

      <div
        key={cur.id}
        id="picker-panel"
        role="tabpanel"
        aria-labelledby={`tab-${cur.id}`}
        tabIndex={0}
        data-swapped={swapped ? "" : undefined}
        className="picker-panel mt-8 flex flex-wrap gap-8"
      >
        <div className="min-w-0 flex-[1_1_380px]">
          <p className="label text-sm text-text-4">{labels.problem}</p>
          <p className="mt-3 text-[clamp(26px,2.6vw,38px)] leading-[1.25] font-bold">{cur.problem}</p>
          {cur.proof ? (
            <a
              href={cur.proof.href}
              className="mt-5.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-live/12 px-4 font-mono text-sm text-live no-underline"
            >
              <span aria-hidden="true">✓</span> {cur.proof.text}
            </a>
          ) : (
            <p className="mt-5.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-2 px-4 font-mono text-sm text-text-2">
              {labels.next}
              <ArrowIcon size={14} />
            </p>
          )}
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="label text-sm text-accent">{labels.build}</p>
          <ul className="mt-3.5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-2.5">
            {cur.builds.map((b, j) => (
              <li
                key={b}
                style={{ "--i": j } as CSSProperties}
                className="flex items-center gap-3 rounded-chip bg-surface-2 p-4 text-[17px] font-medium"
              >
                <span aria-hidden="true" className="size-2.5 shrink-0 bg-accent" />
                <bdi>{b}</bdi>
              </li>
            ))}
          </ul>
          <WhatsAppButton
            source={`picker-${cur.id}`}
            message={cur.whatsappMessage}
            size="md"
            className="mt-5"
          >
            {labels.ask}
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
