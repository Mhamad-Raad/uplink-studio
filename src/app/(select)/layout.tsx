import { LANG_KEY } from "@/i18n/languages";
import { fontVariables } from "../fonts";
import "../globals.css";

// Sends visitors to their language: a saved manual choice, else English (owner decision,
// 2026-12-09). Keeps ?utm_… and #hash.
const redirect = `(function(){var v;try{v=localStorage.getItem(${JSON.stringify(LANG_KEY)})}catch(e){}if(v!=="ckb"&&v!=="ar"&&v!=="en")v="en";location.replace("/"+v+location.search+location.hash)})()`;

export default function SelectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirect }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
