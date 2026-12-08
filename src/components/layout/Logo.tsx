/** 3×3 logo mark. Row by row: D D L / D L D / L D D (D = purple, L = off-white). */
const pattern = ["d", "d", "l", "d", "c", "d", "l", "d", "d"] as const;

export function LogoMark({ size = 28, gap = 3 }: { size?: number; gap?: number }) {
  return (
    <span
      aria-hidden="true"
      dir="ltr"
      className="grid shrink-0 grid-cols-3"
      style={{ width: size, height: size, gap }}
    >
      {pattern.map((c, i) => (
        <span
          key={i}
          className={c === "d" ? "bg-purple" : c === "l" ? "bg-text" : "logo-blink bg-purple-dark"}
        />
      ))}
    </span>
  );
}
