"use client";
import { useState } from "react";

type Labels = { a: string; b: string; toggle: string };

export default function Picker({ labels }: { labels: Labels }) {
  const [a, setA] = useState(true);
  return (
    <>
      <button id="picker-toggle" className="rounded-full border px-4 py-2" onClick={() => setA(!a)}>
        {labels.toggle}
      </button>
      <p key={String(a)} id="picker-value" className="picker-in">
        {a ? labels.a : labels.b}
      </p>
    </>
  );
}
