import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { industries } from "@/content/industries";
import { site } from "@/content/site";
import { pick } from "@/lib/l10n";

const field =
  "mt-2 block w-full rounded-chip border border-line-strong bg-bg px-4 py-3.5 text-lg text-text placeholder:text-text-4 focus:border-accent";

/** Form UI only. Sending (Cloudflare function, Turnstile, fallback) arrives in Iteration 4. */
export async function ContactForm({ locale }: { locale: Locale }) {
  const t = await getTranslations("Form");
  return (
    <form
      aria-labelledby="form-title"
      className="mx-auto mt-16 grid max-w-[760px] gap-5 rounded-panel border border-line bg-surface p-[clamp(20px,3vw,36px)] text-start"
    >
      <h3 id="form-title" className="text-2xl font-bold">
        {t("title")}
      </h3>
      <div className="grid gap-5 phone:grid-cols-2">
        <label className="block">
          <span className="font-medium">{t("name")}</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="font-medium">{t("phone")}</span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            required
            autoComplete="tel"
            placeholder={t("phoneHint")}
            className={`${field} text-start`}
          />
        </label>
      </div>
      <div className="grid gap-5 phone:grid-cols-2">
        <label className="block">
          <span className="font-medium">{t("business")}</span>
          <select name="business" required defaultValue="" className={field}>
            <option value="" disabled>
              {t("choose")}
            </option>
            {industries.map((i) => (
              <option key={i.id} value={i.id}>
                {pick(i.label, locale)}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-medium">
            {t("city")} <span className="text-text-4">({t("optional")})</span>
          </span>
          <select name="city" defaultValue="" className={field}>
            <option value="">{t("choose")}</option>
            {site.cities.map((c) => (
              <option key={c.en} value={c.en.toLowerCase()}>
                {pick(c, locale)}
              </option>
            ))}
            <option value="other">{t("cityOther")}</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="font-medium">{t("need")}</span>
        <textarea
          name="need"
          required
          maxLength={500}
          rows={4}
          aria-describedby="need-hint"
          className={field}
        />
        <span id="need-hint" className="mt-1.5 block text-sm text-text-3">
          {t("needHint")}
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled
          aria-describedby="form-soon"
          className="min-h-14 cursor-not-allowed rounded-full bg-line-strong px-8 text-lg font-bold text-text-3"
        >
          {t("submit")}
        </button>
        <p id="form-soon" className="text-sm text-text-3">
          {t("soon")}
        </p>
      </div>
    </form>
  );
}
