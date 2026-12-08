import { fontVariables } from "../fonts";
import "../globals.css";

export default function SelectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ckb" dir="rtl" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
