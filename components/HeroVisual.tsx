// Warm editorial hero visual — layered waves + confetti arc + monogram (Comeau-inspired, own vibe).
export default function HeroVisual() {
  const arcColors = [
    "#e0533d",
    "#e8784a",
    "#f0a050",
    "#f5c878",
    "#e8a090",
    "#d4648a",
    "#c97eb8",
    "#e0533d",
  ];

  return (
    <div className="hero-visual" aria-hidden="true">
      {/* Warm confetti arc */}
      <div className="hero-arc">
        {arcColors.map((color, i) => (
          <span
            key={i}
            className="hero-arc-segment"
            style={{
              ["--i" as string]: i,
              ["--seg-color" as string]: color,
            }}
          />
        ))}
      </div>

      {/* Monogram "seat" — playful focal point instead of 3D character */}
      <div className="hero-monogram">
        <div className="hero-monogram-inner">
          <span className="font-serif text-4xl font-semibold tracking-tight text-[var(--accent-ink)]">
            S
          </span>
        </div>
        <div className="hero-monogram-shadow" />
      </div>

      {/* Bottom wave layers inside hero */}
      <svg
        className="hero-waves"
        viewBox="0 0 600 80"
        preserveAspectRatio="none"
      >
        <path
          fill="var(--bg-sunken)"
          fillOpacity="0.6"
          d="M0,40 C150,80 300,0 450,40 C525,60 562,50 600,45 L600,80 L0,80 Z"
        />
        <path
          fill="var(--accent-soft)"
          fillOpacity="0.35"
          d="M0,55 C120,25 280,70 420,45 C500,30 560,50 600,40 L600,80 L0,80 Z"
        />
      </svg>
    </div>
  );
}
