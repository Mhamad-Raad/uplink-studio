import { getTranslations } from "next-intl/server";

/** Two rows of services scrolling in opposite directions, following the reading direction. Decorative. */
export async function Tickers() {
  const t = await getTranslations("Tickers");
  const rows = [
    { text: t("row1"), color: "text-text-2" },
    { text: t("row2"), color: "text-accent" },
  ];
  return (
    <div
      aria-hidden="true"
      data-loop=""
      className="flex flex-col gap-3 overflow-hidden border-y border-[#24222c] bg-[#120f1a] py-4.5 font-mono text-lg whitespace-nowrap [:lang(en)_&]:uppercase"
    >
      {rows.map((r, i) => (
        <div key={i} className={`ticker ${r.color}`} data-dir={i === 0 ? "forward" : "back"}>
          {/* Four copies so half the strip is always wider than the screen; the loop shifts by 50%. */}
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="pe-5">
              {r.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
