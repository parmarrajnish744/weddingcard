import type { CSSProperties } from 'react';

interface GaneshMotifProps {
  className?: string;
  size?: number;
  style?: CSSProperties;
}

export function GaneshMotif({ className = '', size = 80, style }: GaneshMotifProps) {
  return (
    <svg
      className={`ganesh-motif ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Shri Ganesh Ji"
      style={{
        display: 'block',
        marginInline: 'auto',
        overflow: 'visible',
        ...style,
      }}
    >
      <title>Shri Ganesh Ji</title>
      <defs>
        <radialGradient id="ganeshGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D9B66F" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#641C28" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8EBDD" />
          <stop offset="50%" stopColor="#D9B66F" />
          <stop offset="100%" stopColor="#B88646" />
        </linearGradient>
      </defs>

      {/* Radiant Halo */}
      <circle cx="50" cy="50" r="46" fill="url(#ganeshGlow)" stroke="#B88646" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
      <circle cx="50" cy="50" r="42" stroke="#D9B66F" strokeWidth="1" opacity="0.6" />

      {/* Mukut / Sacred Crown */}
      <path
        d="M50 12 L58 26 L54 27 L60 38 L40 38 L46 27 L42 26 Z"
        fill="url(#goldGradient)"
        stroke="#42121D"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="18" r="2.2" fill="#641C28" />
      <circle cx="50" cy="28" r="2" fill="#641C28" />

      {/* Ears (Supada Karn) */}
      <path
        d="M38 38 C24 36 20 48 24 58 C28 66 36 65 38 62"
        stroke="url(#goldGradient)"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M62 38 C76 36 80 48 76 58 C72 66 64 65 62 62"
        stroke="url(#goldGradient)"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Sacred Head & Trunk (Vakratunda) */}
      <path
        d="M44 38 C47 44 49 48 49 54 C49 64 44 72 47 78 C49 82 56 83 59 78 C61 74 58 70 54 71 C51 72 52 76 54 77"
        stroke="url(#goldGradient)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Tilak / Trishul Mark on Forehead */}
      <path d="M48 32 C48 30 52 30 52 32 C52 38 48 38 48 32 Z" fill="#641C28" />
      <path d="M46 33 L54 33" stroke="#D9B66F" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="50" cy="35" r="1.3" fill="#D9B66F" />

      {/* Modak (Sweet) in Left Hand */}
      <ellipse cx="64" cy="67" rx="3.5" ry="4.5" fill="url(#goldGradient)" stroke="#641C28" strokeWidth="1" />
      <circle cx="64" cy="63" r="1" fill="#641C28" />

      {/* Abhaya Mudra (Blessing Right Palm) */}
      <path
        d="M34 62 C34 58 37 57 39 60 L39 68 C37 69 34 67 34 62 Z"
        fill="url(#goldGradient)"
        stroke="#42121D"
        strokeWidth="1"
      />
      <circle cx="37" cy="63" r="1.2" fill="#641C28" />
    </svg>
  );
}
