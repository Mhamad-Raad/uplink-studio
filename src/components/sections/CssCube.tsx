const V = "var(--purple)";
const L = "var(--text)";
const base = [V, V, L, V, L, V, L, V, V];
const turns = [
  "rotateY(0deg) translateZ(120px)",
  "rotateY(90deg) translateZ(120px)",
  "rotateY(180deg) translateZ(120px)",
  "rotateY(-90deg) translateZ(120px)",
  "rotateX(90deg) translateZ(120px)",
  "rotateX(-90deg) translateZ(120px)",
];

/** The 3D logo cube from the design, pure CSS. Decorative. Static until Iteration 2 adds motion. */
export function CssCube() {
  return (
    <div className="cube-tilt">
      <div className="cube">
        {turns.map((t, fi) => (
          <div key={t} className="cube-face" style={{ transform: t }}>
            {base.map((c, i) => (
              <span
                key={i}
                className={(i + fi) % 4 === 0 ? "cube-blink" : undefined}
                style={{ background: i === (fi * 2) % 9 ? "var(--accent)" : c }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
