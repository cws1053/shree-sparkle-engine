// Golden vector glyphs — Vedic planetary deities & symbols.
// Each glyph is a hand-drawn SVG rendered in a gold gradient.
import { useId } from "react";

type Props = { planet: string; size?: number; className?: string };

// Map "Sun · Surya" / "Rahu · North Node" etc. → glyph key
function key(p: string): string {
  const low = p.toLowerCase();
  if (low.includes("sun") || low.includes("surya")) return "sun";
  if (low.includes("moon") || low.includes("chandra")) return "moon";
  if (low.includes("mars") || low.includes("mangal")) return "mars";
  if (low.includes("mercury") || low.includes("budh")) return "mercury";
  if (low.includes("jupiter") || low.includes("guru") || low.includes("brihaspati"))
    return "jupiter";
  if (low.includes("venus") || low.includes("shukra")) return "venus";
  if (low.includes("saturn") || low.includes("shani")) return "saturn";
  if (low.includes("rahu")) return "rahu";
  if (low.includes("ketu")) return "ketu";
  return "om";
}

export function PlanetGlyph({ planet, size = 44, className = "" }: Props) {
  const uid = useId().replace(/:/g, "");
  const id = `pg-${key(planet)}-${uid}`;
  const gradId = `${id}-grad`;
  const k = key(planet);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-label={planet}
      role="img"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7E7A3" />
          <stop offset="45%" stopColor="#D4A94A" />
          <stop offset="100%" stopColor="#8B6A1F" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5D06B" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F5D06B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill={`url(#${id}-glow)`} />

      <g
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {k === "sun" && (
          <>
            <circle cx="32" cy="32" r="9" fill={`url(#${gradId})`} />
            <circle cx="32" cy="32" r="2.2" fill="#0a0710" stroke="none" />
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const r1 = 14;
              const r2 = i % 2 ? 22 : 26;
              const x1 = Number((32 + Math.cos(a) * r1).toFixed(3));
              const y1 = Number((32 + Math.sin(a) * r1).toFixed(3));
              const x2 = Number((32 + Math.cos(a) * r2).toFixed(3));
              const y2 = Number((32 + Math.sin(a) * r2).toFixed(3));
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </>
        )}

        {k === "moon" && (
          <>
            <path d="M42 14 A20 20 0 1 0 42 50 A15 15 0 1 1 42 14 Z" fill={`url(#${gradId})`} />
            <circle cx="24" cy="24" r="1.4" fill="#0a0710" stroke="none" />
            <circle cx="22" cy="34" r="1" fill="#0a0710" stroke="none" />
          </>
        )}

        {k === "mars" && (
          // Trishul (trident) — Mangal's weapon
          <>
            <line x1="32" y1="18" x2="32" y2="52" />
            <path d="M22 22 L22 12 M32 22 L32 8 M42 22 L42 12" />
            <path
              d="M18 22 Q22 16 22 12 Q22 16 26 22 M28 22 Q32 14 32 8 Q32 14 36 22 M38 22 Q42 16 42 12 Q42 16 46 22"
              fill={`url(#${gradId})`}
            />
            <rect
              x="26"
              y="46"
              width="12"
              height="3"
              rx="1"
              fill={`url(#${gradId})`}
              stroke="none"
            />
          </>
        )}

        {k === "mercury" && (
          // Budh — book / quill
          <>
            <circle cx="32" cy="20" r="6" fill={`url(#${gradId})`} />
            <path d="M32 26 v6" />
            <path d="M18 34 h28 v18 h-28 z" />
            <path d="M32 34 v18" />
            <path d="M22 40 h6 M22 44 h6 M36 40 h6 M36 44 h6" />
          </>
        )}

        {k === "jupiter" && (
          // Guru — kalasha / lotus (wisdom)
          <>
            <path d="M22 20 Q32 8 42 20 Q38 22 32 22 Q26 22 22 20 Z" fill={`url(#${gradId})`} />
            <path d="M24 22 L20 30 Q32 40 44 30 L40 22" fill={`url(#${gradId})`} />
            <path d="M20 32 L44 32" />
            <path d="M22 36 Q32 42 42 36" />
            <path d="M32 8 v-4 M28 6 l4 -4 4 4" />
          </>
        )}

        {k === "venus" && (
          // Shukra — lotus / feminine symbol
          <>
            <circle cx="32" cy="24" r="10" />
            <path d="M32 34 v18 M24 44 h16" />
            <path
              d="M32 16 Q28 20 26 24 Q28 22 32 22 Q36 22 38 24 Q36 20 32 16 Z"
              fill={`url(#${gradId})`}
            />
          </>
        )}

        {k === "saturn" && (
          // Shani — scale of justice / ring planet
          <>
            <ellipse cx="32" cy="32" rx="10" ry="10" fill={`url(#${gradId})`} />
            <ellipse cx="32" cy="32" rx="20" ry="6" />
            <ellipse cx="32" cy="32" rx="16" ry="4" />
            <circle cx="32" cy="32" r="3" fill="#0a0710" stroke="none" />
          </>
        )}

        {k === "rahu" && (
          // Rahu — dragon head / serpent
          <>
            <path d="M18 40 Q18 20 32 20 Q46 20 46 40" />
            <path d="M18 40 Q18 48 24 48" />
            <path d="M46 40 Q46 48 40 48" />
            <circle cx="26" cy="32" r="2" fill={`url(#${gradId})`} stroke="none" />
            <circle cx="38" cy="32" r="2" fill={`url(#${gradId})`} stroke="none" />
            <path d="M24 42 Q32 46 40 42" />
            <path d="M22 20 L20 14 M42 20 L44 14" />
          </>
        )}

        {k === "ketu" && (
          // Ketu — flag / serpent tail
          <>
            <line x1="24" y1="10" x2="24" y2="54" />
            <path d="M24 12 Q40 14 44 22 Q40 24 24 24 Z" fill={`url(#${gradId})`} />
            <path d="M28 30 Q34 34 40 30 Q34 36 28 42 Q22 48 28 52" />
          </>
        )}

        {k === "om" && (
          <text
            x="32"
            y="42"
            textAnchor="middle"
            fontSize="32"
            fill={`url(#${gradId})`}
            stroke="none"
            fontFamily="serif"
          >
            ॐ
          </text>
        )}
      </g>
    </svg>
  );
}
