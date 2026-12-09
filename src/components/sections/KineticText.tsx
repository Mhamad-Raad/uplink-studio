import { getTranslations } from "next-intl/server";

/** Giant two-part line, sized so the whole phrase fits the screen. Wraps to two lines on phones. Decorative. */
export async function KineticText() {
  const t = await getTranslations("Kinetic");
  return (
    <div aria-hidden="true" data-reveal="" className="kinetic-wrap pt-20">
      <div className="kinetic">
        <span>{t("tailored")}</span>
        <span className="kinetic-dot">·</span>
        <em>{t("notTemplated")}</em>
      </div>
    </div>
  );
}
