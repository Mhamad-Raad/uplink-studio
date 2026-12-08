import { getTranslations } from "next-intl/server";

/** Giant outlined line. Slides with scroll from Iteration 2. Decorative. */
export async function KineticText() {
  const t = await getTranslations("Kinetic");
  const a = t("tailored");
  const b = t("notTemplated");
  return (
    <div aria-hidden="true" className="overflow-hidden pt-20">
      <div className="kinetic">
        {a} · <em>{b}</em> · {a} · <em>{b}</em>
      </div>
    </div>
  );
}
