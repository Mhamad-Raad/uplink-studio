import { LANG_KEY } from "@/i18n/languages";
import { fontVariables } from "../fonts";
import "../globals.css";

// Sends visitors to their language: a saved manual choice, else Arabic if the browser's first
// language is Arabic, else Kurdish. English only by click. Keeps ?utm_… and #hash.
const redirect = `(function(){var v;try{v=localStorage.getItem(${JSON.stringify(LANG_KEY)})}catch(e){}if(v!=="ckb"&&v!=="ar"&&v!=="en"){var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";v=/^ar(-|$)/i.test(l)?"ar":"ckb"}location.replace("/"+v+location.search+location.hash)})()`;

export default function SelectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ckb" dir="rtl" className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirect }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
