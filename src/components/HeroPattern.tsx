type Glyph = "atom" | "wave" | "grid" | "hex" | "spiral" | "lattice" | "leaf" | "spark" | "node";

interface FieldTheme {
  from: string;
  to: string;
  accent: string;
  glyph: Glyph;
}

const THEMES: Record<string, FieldTheme> = {
  "Computational Biology": { from: "#0d3b2e", to: "#34d399", accent: "#10b981", glyph: "spiral" },
  "Quantum Sensing": { from: "#1e1b4b", to: "#8b5cf6", accent: "#a78bfa", glyph: "wave" },
  "Protein Folding AI": { from: "#3a0f3f", to: "#e879f9", accent: "#d946ef", glyph: "spiral" },
  Nanomedicine: { from: "#3a0a0f", to: "#fb7185", accent: "#f43f5e", glyph: "atom" },
  "AgriSensor Networks": { from: "#1a3408", to: "#a3e635", accent: "#84cc16", glyph: "leaf" },
  "Carbon Capture Materials": { from: "#053e30", to: "#22d3ee", accent: "#10b981", glyph: "hex" },
  "Medical Imaging AI": { from: "#0c2a4a", to: "#38bdf8", accent: "#0ea5e9", glyph: "node" },
  "Smart Grid Control": { from: "#3a2807", to: "#facc15", accent: "#eab308", glyph: "spark" },
  "Desalination Tech": { from: "#073a4a", to: "#22d3ee", accent: "#06b6d4", glyph: "wave" },
  "Earthquake Prediction ML": { from: "#1c1917", to: "#fb923c", accent: "#f97316", glyph: "wave" },
  "Cybersecurity Protocols": { from: "#1e1b4b", to: "#6366f1", accent: "#818cf8", glyph: "grid" },
  "Bioplastic Synthesis": { from: "#052e1a", to: "#4ade80", accent: "#22c55e", glyph: "leaf" },
  "Solid-state Batteries": { from: "#0a1f4a", to: "#3b82f6", accent: "#60a5fa", glyph: "lattice" },
  "Fusion Energy": { from: "#3a0a07", to: "#fb923c", accent: "#f97316", glyph: "spark" },
  "Synthetic Biology": { from: "#3a083a", to: "#f472b6", accent: "#ec4899", glyph: "spiral" },
  "Robotic Surgery": { from: "#0c3349", to: "#06b6d4", accent: "#0891b2", glyph: "node" },
  "Edge Computing AI": { from: "#1e1b4b", to: "#a78bfa", accent: "#8b5cf6", glyph: "grid" },
  "Brain-Computer Interface": { from: "#2e0a4a", to: "#c084fc", accent: "#a855f7", glyph: "node" },
  Photovoltaics: { from: "#3a2807", to: "#fbbf24", accent: "#f59e0b", glyph: "hex" },
  Bioinformatics: { from: "#062f2f", to: "#2dd4bf", accent: "#14b8a6", glyph: "lattice" },
};

function themeFor(field: string): FieldTheme {
  return THEMES[field] ?? { from: "#1c1917", to: "#737373", accent: "#a3a3a3", glyph: "grid" };
}

function hashSeed(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function HeroPattern({
  field,
  userId,
  className = "",
  height = 200,
}: {
  field: string;
  userId: string;
  className?: string;
  height?: number;
}) {
  const t = themeFor(field);
  const seed = hashSeed(userId);
  const id = `hp-${seed.toString(36)}`;
  const blob1Cx = 20 + (seed % 30);
  const blob1Cy = 20 + ((seed >> 3) % 40);
  const blob2Cx = 70 + ((seed >> 5) % 25);
  const blob2Cy = 50 + ((seed >> 7) % 35);

  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ height }}>
      <svg
        viewBox="0 0 100 60"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        aria-hidden
      >
        <defs>
          <radialGradient id={`${id}-base`} cx="50%" cy="50%" r="80%">
            <stop offset="0%" stopColor={t.to} stopOpacity="0.95" />
            <stop offset="100%" stopColor={t.from} stopOpacity="1" />
          </radialGradient>
          <radialGradient id={`${id}-blob1`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={t.accent} stopOpacity="0.55" />
            <stop offset="100%" stopColor={t.accent} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-blob2`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <pattern id={`${id}-dots`} x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="0.6" cy="0.6" r="0.4" fill="#ffffff" fillOpacity="0.18" />
          </pattern>
          <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <rect width="100" height="60" fill={`url(#${id}-base)`} />
        <circle cx={blob1Cx} cy={blob1Cy} r="40" fill={`url(#${id}-blob1)`} />
        <circle cx={blob2Cx} cy={blob2Cy} r="28" fill={`url(#${id}-blob2)`} />
        <rect width="100" height="60" fill={`url(#${id}-dots)`} />
        <Glyph glyph={t.glyph} accent={t.accent} />
        <rect width="100" height="60" fill={`url(#${id}-shade)`} />
      </svg>
    </div>
  );
}

function Glyph({ glyph, accent }: { glyph: Glyph; accent: string }) {
  const stroke = "rgba(255,255,255,0.4)";
  switch (glyph) {
    case "atom":
      return (
        <g stroke={stroke} strokeWidth="0.25" fill="none" transform="translate(78 18)">
          <ellipse cx="0" cy="0" rx="9" ry="3.2" />
          <ellipse cx="0" cy="0" rx="9" ry="3.2" transform="rotate(60)" />
          <ellipse cx="0" cy="0" rx="9" ry="3.2" transform="rotate(120)" />
          <circle cx="0" cy="0" r="1.4" fill={accent} stroke="none" />
        </g>
      );
    case "wave":
      return (
        <g stroke={stroke} strokeWidth="0.4" fill="none">
          <path d="M0 35 C 12 27, 24 43, 36 35 S 60 27, 72 35 S 96 43, 110 35" />
          <path d="M0 42 C 12 34, 24 50, 36 42 S 60 34, 72 42 S 96 50, 110 42" opacity="0.6" />
        </g>
      );
    case "grid":
      return (
        <g stroke={stroke} strokeWidth="0.18" fill="none" transform="translate(70 12)">
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 6} x2="30" y2={i * 6} />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 6} y1="0" x2={i * 6} y2="30" />
          ))}
        </g>
      );
    case "hex":
      return (
        <g stroke={stroke} strokeWidth="0.3" fill="none" transform="translate(80 18)">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const cx = col * 6 + (row % 2 ? 3 : 0);
              const cy = row * 5;
              const points = [0, 60, 120, 180, 240, 300]
                .map((a) => {
                  const r = (a * Math.PI) / 180;
                  return `${cx + 2.5 * Math.cos(r)},${cy + 2.5 * Math.sin(r)}`;
                })
                .join(" ");
              return <polygon key={`${row}-${col}`} points={points} />;
            }),
          )}
        </g>
      );
    case "spiral":
      return (
        <g stroke={stroke} strokeWidth="0.35" fill="none" transform="translate(82 22)">
          <path d="M0 0 m -10 0 a 10 10 0 1 0 20 0 a 7 7 0 1 0 -14 0 a 4 4 0 1 0 8 0 a 1.5 1.5 0 1 0 -3 0" />
        </g>
      );
    case "lattice":
      return (
        <g stroke={stroke} strokeWidth="0.25" fill="none" transform="translate(72 14)">
          {[0, 1, 2, 3, 4].map((i) =>
            [0, 1, 2, 3, 4].map((j) => (
              <g key={`${i}-${j}`}>
                <circle cx={i * 6} cy={j * 6} r="0.7" fill={accent} stroke="none" />
                {i < 4 && <line x1={i * 6} y1={j * 6} x2={(i + 1) * 6} y2={j * 6} />}
                {j < 4 && <line x1={i * 6} y1={j * 6} x2={i * 6} y2={(j + 1) * 6} />}
              </g>
            )),
          )}
        </g>
      );
    case "leaf":
      return (
        <g stroke={stroke} strokeWidth="0.35" fill="none" transform="translate(80 14) rotate(20)">
          <path d="M0 0 C 6 -10, 16 -8, 18 4 C 16 14, 6 14, 0 0 Z" fill={accent} fillOpacity="0.18" />
          <path d="M0 0 L 18 4" />
        </g>
      );
    case "spark":
      return (
        <g stroke={stroke} strokeWidth="0.4" fill="none">
          <path d="M65 38 L 70 25 L 74 33 L 79 18 L 84 30 L 90 22 L 95 28" />
        </g>
      );
    case "node":
    default:
      return (
        <g stroke={stroke} strokeWidth="0.3" transform="translate(72 14)">
          <line x1="0" y1="0" x2="14" y2="6" />
          <line x1="14" y1="6" x2="20" y2="20" />
          <line x1="14" y1="6" x2="26" y2="2" />
          <line x1="20" y1="20" x2="6" y2="22" />
          <line x1="0" y1="0" x2="6" y2="22" />
          <circle cx="0" cy="0" r="1.3" fill={accent} />
          <circle cx="14" cy="6" r="1.3" fill={accent} />
          <circle cx="20" cy="20" r="1.3" fill={accent} />
          <circle cx="26" cy="2" r="1.3" fill={accent} />
          <circle cx="6" cy="22" r="1.3" fill={accent} />
        </g>
      );
  }
}
