/**
 * Phone input helpers. Visitors type numbers with Arabic-Indic (٠–٩) or Persian (۰–۹)
 * digits, spaces, dashes and brackets, as 07xx… or +964 7xx…. We normalise before validating.
 */

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const PERSIAN = "۰۱۲۳۴۵۶۷۸۹";

/** Converts ٠–٩ and ۰–۹ to 0–9. Leaves everything else alone. */
export function toLatinDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (d) => {
    const i = ARABIC_INDIC.indexOf(d);
    return String(i >= 0 ? i : PERSIAN.indexOf(d));
  });
}

/** Latin digits, with spaces, dashes, dots, brackets and bidi marks removed. Keeps a leading +. */
export function cleanPhone(input: string): string {
  const s = toLatinDigits(input)
    .replace(/[‎‏‪-‮⁦-⁩]/g, "")
    .replace(/[\s\-–.()]/g, "");
  return s.startsWith("+") ? `+${s.slice(1).replace(/\D/g, "")}` : s.replace(/\D/g, "");
}

/**
 * Returns the number in E.164 (+9647XXXXXXXXX), or null if it isn't a valid phone.
 * Iraqi mobiles: 07XXXXXXXXX, 7XXXXXXXXX, +9647…, 009647…, 9647….
 * Other countries: must start with + or 00 and have 8–15 digits.
 */
export function normalizePhone(input: string): string | null {
  let s = cleanPhone(input);
  if (s.startsWith("00")) s = `+${s.slice(2)}`;

  const iraqMobile = /^(?:\+?964|0)?(7[0-9]{9})$/;
  const m = s.match(iraqMobile);
  if (m) return `+964${m[1]}`;

  if (/^\+[1-9][0-9]{7,14}$/.test(s) && !s.startsWith("+964")) return s;
  return null;
}

/** Digits only, for wa.me links (no +). */
export function waNumber(e164: string): string {
  return e164.replace(/\D/g, "");
}

/** Shows +9647501234567 as +964 750 123 4567. */
export const prettyPhone = (e164: string) => e164.replace(/^\+964(\d{3})(\d{3})(\d{4})$/, "+964 $1 $2 $3");
