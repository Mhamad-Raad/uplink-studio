import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { toolGroups } from "@/content/tools";
import { brandIcons, type BrandIcon } from "@/content/brand-icons";
import type { ToolGroup } from "@/lib/schemas";
import { pick } from "@/lib/l10n";

/** The tiles of one group. Servers and AI become a compact one-column list on phones. */
function Tiles({
  group,
  locale,
  cols,
  stacked = false,
  dark = false,
}: {
  group: ToolGroup;
  locale: Locale;
  cols: string;
  /** Icon above the name at every width; otherwise only from 600 px (rows on phones). */
  stacked?: boolean;
  dark?: boolean;
}) {
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {group.tools.map((tool, i) => (
        <li
          key={tool.name}
          style={{ "--t": i } as CSSProperties}
          className={`tool-tile flex gap-3 rounded-2xl border px-4 py-3.5 ${
            stacked ? "flex-col items-start" : "items-center phone:flex-col phone:items-start"
          } ${dark ? "border-[rgba(245,242,255,0.18)] bg-bg/35" : "border-line bg-bg"}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="currentColor"
            className={`shrink-0 ${dark ? "text-[#d6c8ff]" : "tool-icon text-text-4"}`}
          >
            <path d={brandIcons[tool.icon as BrandIcon]} />
          </svg>
          <div className="min-w-0">
            <p
              dir="ltr"
              className={`text-base leading-tight font-bold ${dark ? "text-[#f5f2ff]" : "tool-name text-text-2"}`}
            >
              {tool.name}
            </p>
            <p className={`mt-0.5 text-sm ${dark ? "text-[#e9e2ff]" : "text-text-3"}`}>
              {pick(tool.use, locale)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const group = (id: ToolGroup["id"]) => toolGroups.find((g) => g.id === id)!;

export async function Tools({ locale }: { locale: Locale }) {
  const t = await getTranslations("Tools");
  const card =
    "spot flex flex-col gap-5 rounded-card border border-line bg-surface p-[clamp(20px,2.5vw,32px)]";
  const h3 = "label text-[13px] text-text-3";

  return (
    <section id="tools" className="mx-auto max-w-content px-(--gutter) pt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-sm text-accent">{t("label")}</p>
          <h2 data-reveal="" className="headline mt-3.5 text-[clamp(40px,5.6vw,84px)]">
            {t("title1")} <em className="text-accent not-italic">{t("title2")}</em>
          </h2>
        </div>
        <p data-reveal="" style={{ "--i": 1 } as CSSProperties} className="max-w-[400px] text-lg text-text-3">
          {t("lead")}
        </p>
      </div>

      <div className="mt-14 grid gap-4 nav:grid-cols-[5fr_7fr] nav:gap-6">
        <div className="flex flex-col gap-4 nav:gap-6">
          {/* Cameras: framed like a camera view. The REC dot is the only thing that moves. */}
          <section
            data-loop=""
            data-reveal=""
            className="spot relative flex min-h-[240px] nav:min-h-[340px] flex-col justify-between gap-6 overflow-hidden rounded-card border border-line bg-[#120f1a] p-[clamp(28px,3vw,40px)]"
          >
            {[
              "top-4 start-4 border-s-2 border-t-2",
              "top-4 end-4 border-e-2 border-t-2",
              "bottom-4 start-4 border-s-2 border-b-2",
              "bottom-4 end-4 border-e-2 border-b-2",
            ].map((c) => (
              <span key={c} aria-hidden="true" className={`absolute size-7 border-accent ${c}`} />
            ))}
            <div className="flex items-center justify-between gap-4">
              <h3 className={h3}>{t("cameras")}</h3>
              <span aria-hidden="true" className="flex items-center gap-2 font-mono text-[13px]">
                <span className="rec-dot size-2.5 rounded-full bg-[#f87171]" />
                {t("rec")}
              </span>
            </div>
            <div>
              <p
                dir="ltr"
                className="text-[clamp(52px,6.5vw,88px)] leading-none font-bold whitespace-nowrap rtl:text-end"
              >
                8K<span className="text-accent"> · </span>12K
              </p>
              <p className="mt-3 text-lg text-text-2">{t("camText")}</p>
            </div>
          </section>

          <section data-reveal="" style={{ "--i": 1 } as CSSProperties} className={`${card} nav:flex-1`}>
            <h3 className={h3}>{t("servers")}</h3>
            <Tiles group={group("servers")} locale={locale} cols="grid-cols-1 phone:grid-cols-3" />
          </section>
        </div>

        <div className="flex flex-col gap-4 nav:gap-6">
          <section data-reveal="" style={{ "--i": 2 } as CSSProperties} className={`${card} nav:flex-1`}>
            <h3 className={h3}>{t("software")}</h3>
            <Tiles
              group={group("software")}
              locale={locale}
              cols="grid-cols-2 min-[820px]:grid-cols-4"
              stacked
            />
          </section>

          <section
            data-reveal=""
            style={{ "--i": 3 } as CSSProperties}
            className={`${card} border-accent-deep bg-accent-deep nav:flex-1`}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="label text-[13px] text-[#e9e2ff]">{t("ai")}</h3>
              <span aria-hidden="true" dir="ltr" className="text-4xl leading-none font-bold text-[#d6c8ff]">
                AI
              </span>
            </div>
            <Tiles group={group("ai")} locale={locale} cols="grid-cols-1 phone:grid-cols-3" dark />
          </section>
        </div>
      </div>
    </section>
  );
}
