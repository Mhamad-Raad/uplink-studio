import { getTranslations } from "next-intl/server";

/** Giant line that scrolls on a loop, like the tickers, so every word passes by. Decorative. */
export async function KineticText() {
  const t = await getTranslations("Kinetic");
  const a = t("tailored");
  const b = t("notTemplated");
  return (
    <div aria-hidden="true" data-loop="" className="overflow-hidden pt-20">
      <div className="kinetic">
        {/* Four copies so half the strip is always wider than the screen; the loop shifts by 50%. */}
        {[0, 1, 2, 3].map((k) => (
          <span key={k}>
            {a} · <em>{b}</em> ·&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}
