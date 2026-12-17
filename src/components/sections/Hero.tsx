import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { site } from "@/content/site";
import { orders } from "@/content/orders";
import { pick } from "@/lib/l10n";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { ArrowIcon } from "@/components/ui/icons";
import { CssCube } from "./CssCube";
import { LiveOrders } from "@/components/motion/LiveOrders";

const tagColor = { live: "text-live", warn: "text-warn", accent: "text-accent", text: "text-text" } as const;
const tagFloat = ["[--t:6.5s] [--o:-4s]", "[--t:7s] [--o:-2s]", "[--t:7.5s] [--o:-1s]", "[--t:6s] [--o:0s]"];
const tagPos = ["-start-1.5 -top-3.5", "-end-1.5 top-1", "start-1.5 bottom-3.5", "end-0 -bottom-1.5"];

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("Hero");
  const live = await getTranslations("Live");
  const wa = await getTranslations("WhatsApp");
  const statuses = [
    { label: live("new"), color: "text-live" },
    { label: live("cooking"), color: "text-warn" },
    { label: live("ready"), color: "text-accent" },
  ];

  return (
    <section id="top" className="relative flex min-h-[820px] items-center">
      <div aria-hidden="true" data-loop="" className="hero-floor">
        <div />
      </div>
      <div aria-hidden="true" className="hero-glow" />

      <div className="relative mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-12 px-(--gutter) pt-15 pb-30">
        <div className="min-w-0 flex-[1_1_600px]">
          <p className="label rise-soft flex items-center gap-3 text-sm text-accent">
            <span aria-hidden="true" className="anim-pulse size-2.5 rounded-full bg-live" />
            {t("eyebrow")}
          </p>
          <h1 className="headline headline-hero mt-6 text-[clamp(40px,6.6vw,100px)]">
            <span className="rise-line">
              <span className="rise">{t("line1")}</span>
            </span>
            <span className="rise-line">
              <span className="rise [--d:0.15s]">
                {t.rich("line2", { accent: (chunks) => <span className="text-accent">{chunks}</span> })}
              </span>
            </span>
          </h1>
          <p className="rise-soft mt-8 max-w-[600px] [--d:0.3s] text-[clamp(18px,1.5vw,21px)] text-text-2">
            {t.rich("lead", { b: (chunks) => <strong className="text-text">{chunks}</strong> })}
          </p>
          <div className="rise-soft mt-8.5 flex flex-wrap gap-3.5 [--d:0.45s]">
            <WhatsAppButton
              source="hero"
              message={wa("hero")}
              icon={false}
              className="glow-ring [--ring-d:1.6s]"
            >
              {t("cta")}
              <ArrowIcon />
            </WhatsAppButton>
            <a
              href="#solutions"
              className="inline-flex min-h-15 items-center rounded-full border border-[#4a4656] bg-bg/50 px-7 text-lg font-medium no-underline hover:border-accent"
            >
              {t("secondary")}
            </a>
          </div>
        </div>

        <div className="scene rise-soft [--d:0.3s]" aria-hidden="true" dir="ltr">
          <div className="scene-3d" data-loop="">
            <div className="orbit">
              <span className="-m-[11px] size-[22px] bg-text [--a:40deg] [--o:-1s] [--t:9s]" />
              <span className="-m-[7px] size-3.5 bg-accent [--a:160deg] [--o:-9s] [--t:17s]" />
              <span className="-m-[15px] size-[30px] border-2 border-accent [--a:280deg] [--o:-4s] [--t:13s]" />
            </div>
            <CssCube />
            <div className="hero-tags pointer-events-none absolute inset-0 font-mono text-[13px]">
              {site.heroTags.map((tag, i) => (
                <span
                  key={i}
                  className={`float absolute rounded-full border border-line-strong bg-[rgba(23,21,31,0.92)] px-3.5 py-2 ${tagPos[i]} ${tagFloat[i]}`}
                >
                  <bdi>
                    <span className={tagColor[tag.color]}>●</span> {pick(tag.label, locale)}
                  </bdi>
                </span>
              ))}
            </div>
            <div
              dir={locale === "en" ? "ltr" : "rtl"}
              className="live-card float flex [--t:6s] w-[210px] flex-col gap-1.5 rounded-[18px] border border-line-strong bg-[rgba(23,21,31,0.92)] p-3.5 font-mono text-xs shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
            >
              <LiveOrders
                title={live("title")}
                statuses={statuses}
                tables={orders.map((o) => pick(o.table, locale))}
              />
            </div>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: tiltScript }} />
    </section>
  );
}

/**
 * Cube motion, one CSS variable (--tilt), off when paused or with reduced motion.
 * - Mouse: follows and turns toward the pointer.
 * - Touch: turns as the page scrolls, and spins when dragged sideways (vertical drags still scroll:
 *   the cube has touch-action: pan-y).
 */
const tiltScript = `(function(){var d=document.documentElement,c=document.querySelector(".cube-tilt");if(!c)return;var rm=matchMedia("(prefers-reduced-motion: reduce)"),fine=matchMedia("(hover: hover) and (pointer: fine)"),off=function(){return rm.matches||d.dataset.motion==="paused"},f=0,set=function(v){f||(f=requestAnimationFrame(function(){f=0;c.style.setProperty("--tilt",v())}))};addEventListener("pointermove",function(e){if(off()||!fine.matches||e.pointerType!=="mouse")return;var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;set(function(){return"translate("+(x*20).toFixed(1)+"px,"+(y*14).toFixed(1)+"px) rotateX("+(-y*22).toFixed(2)+"deg) rotateY("+(x*30).toFixed(2)+"deg)"})},{passive:true});var dx=0,dy=0,sx=0,sy=0,bx=0,by=0,drag=false,t=function(){var s=scrollY;return"rotateX("+(-(s*.015+dy)).toFixed(2)+"deg) rotateY("+(s*.06+dx).toFixed(2)+"deg)"};addEventListener("scroll",function(){if(off()||fine.matches)return;set(t)},{passive:true});c.addEventListener("pointerdown",function(e){if(off()||e.pointerType==="mouse")return;drag=true;try{c.setPointerCapture(e.pointerId)}catch(_){}sx=e.clientX;sy=e.clientY;bx=dx;by=dy;c.setAttribute("data-drag","")});c.addEventListener("pointermove",function(e){if(!drag)return;dx=bx+(e.clientX-sx)*.5;dy=by+(e.clientY-sy)*.2;set(t)});var end=function(){drag=false;c.removeAttribute("data-drag")};c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end)})()`;
