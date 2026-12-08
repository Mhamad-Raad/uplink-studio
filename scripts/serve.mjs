// Serves out/ like Cloudflare Pages: /ckb → /ckb.html, unknown → nearest 404.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";

const root = "out";
const port = Number(process.env.PORT) || 4173;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".avif": "image/avif",
  ".webp": "image/webp",
};

async function file(path) {
  try {
    if ((await stat(path)).isFile()) return path;
  } catch {}
  return null;
}

createServer(async (req, res) => {
  const url = normalize(decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname));
  for (const c of [url, `${url}.html`, join(url, "index.html")]) {
    const p = await file(join(root, c));
    if (p) {
      res.writeHead(200, { "content-type": types[extname(p)] ?? "application/octet-stream" });
      return res.end(await readFile(p));
    }
  }
  const locale = url.split("/")[1];
  const notFound = (await file(join(root, locale, "404.html"))) ?? join(root, "404.html");
  res.writeHead(404, { "content-type": types[".html"] });
  res.end(await readFile(notFound));
}).listen(port, () => console.log(`http://localhost:${port}`));
