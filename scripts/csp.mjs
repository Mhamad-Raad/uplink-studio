// After `next build`: write a per-page CSP <meta> with the sha256 of every inline script.
import { createHash } from "node:crypto";
import { readFile, writeFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
// Turnstile, Umami Cloud and Cloudflare Web Analytics (beacon injected by Pages when it's switched on).
const HOSTS = {
  script: [
    "https://challenges.cloudflare.com",
    "https://cloud.umami.is",
    "https://static.cloudflareinsights.com",
  ],
  connect: [
    "https://challenges.cloudflare.com",
    "https://cloud.umami.is",
    "https://api-gateway.umami.dev",
    "https://cloudflareinsights.com",
  ],
  frame: ["https://challenges.cloudflare.com"],
};

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

const inlineScript = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g;

export function buildCsp(html) {
  const hashes = new Set();
  for (const [, body] of html.matchAll(inlineScript)) {
    if (!body) continue;
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }
  return [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(" ")} ${HOSTS.script.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self' ${HOSTS.connect.join(" ")}`,
    `frame-src ${HOSTS.frame.join(" ")}`,
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

let n = 0;
for await (const file of htmlFiles(OUT)) {
  const html = await readFile(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const meta = `<meta http-equiv="Content-Security-Policy" content="${buildCsp(html)}"/>`;
  await writeFile(file, html.replace(/<head([^>]*)>/, `<head$1>${meta}`));
  n++;
}
console.log(`csp: ${n} pages`);
