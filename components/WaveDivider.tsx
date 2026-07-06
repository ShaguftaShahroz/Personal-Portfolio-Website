type Props = {
  /** flip = wave points up (sits above footer); default points down */
  flip?: boolean;
  className?: string;
};

// Layered warm SVG waves — Comeau-style depth, cream/coral palette.
export default function WaveDivider({ flip = false, className = "" }: Props) {
  return (
    <div
      className={`wave-divider pointer-events-none w-full overflow-hidden leading-[0] ${flip ? "wave-divider--flip" : ""} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-16 w-full sm:h-24 md:h-28"
      >
        <path
          fill="var(--wave-3)"
          d="M0,64 C320,120 480,0 720,48 C960,96 1120,24 1440,64 L1440,120 L0,120 Z"
        />
        <path
          fill="var(--wave-2)"
          d="M0,80 C280,32 520,112 760,72 C1000,32 1200,96 1440,56 L1440,120 L0,120 Z"
        />
        <path
          fill="var(--wave-1)"
          d="M0,96 C360,48 600,112 900,80 C1140,56 1320,88 1440,72 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}
