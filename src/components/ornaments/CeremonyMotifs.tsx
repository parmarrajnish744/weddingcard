import type { CSSProperties } from 'react';

interface MotifProps {
  className?: string;
  size?: number;
  style?: CSSProperties;
}

/**
 * Haldi Ceremony SVG:
 * Turmeric bowl (vati/katori), marigold blossoms, mango leaves, auspicious haldi splash.
 */
export function HaldiCeremonyMotif({ className = '', size = 110, style }: MotifProps) {
  return (
    <svg
      className={`ceremony-motif haldi-motif ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Haldi Ceremony Motif"
      style={{
        display: 'block',
        marginInline: 'auto',
        overflow: 'visible',
        ...style,
      }}
    >
      <title>Traditional Haldi Pithi Bowl & Marigolds</title>
      <defs>
        <radialGradient id="haldiTurmeric" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFF2A3" />
          <stop offset="45%" stopColor="#E4B64D" />
          <stop offset="100%" stopColor="#B88646" />
        </radialGradient>
        <linearGradient id="haldiBowlGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8EBDD" />
          <stop offset="50%" stopColor="#D9B66F" />
          <stop offset="100%" stopColor="#8A5A20" />
        </linearGradient>
      </defs>

      {/* Halo Glow */}
      <circle cx="60" cy="62" r="48" fill="rgba(228, 182, 77, 0.16)" stroke="#E4B64D" strokeWidth="1" strokeDasharray="3 3" />

      {/* Mango Leaves under the bowl */}
      <path d="M28 66 C14 54 18 42 34 50 C36 56 34 62 28 66 Z" fill="#263D31" stroke="#D9B66F" strokeWidth="1" />
      <path d="M92 66 C106 54 102 42 86 50 C84 56 86 62 92 66 Z" fill="#263D31" stroke="#D9B66F" strokeWidth="1" />

      {/* Brass Haldi Bowl (Katori) */}
      <path
        d="M24 58 C24 86 96 86 96 58 C96 54 24 54 24 58 Z"
        fill="url(#haldiBowlGold)"
        stroke="#42121D"
        strokeWidth="2"
      />
      <ellipse cx="60" cy="58" rx="36" ry="10" fill="url(#haldiTurmeric)" stroke="#8A5A20" strokeWidth="1.5" />

      {/* Golden Turmeric Mound */}
      <ellipse cx="60" cy="54" rx="26" ry="8" fill="#F8C644" />
      <circle cx="60" cy="51" r="3" fill="#D97706" />

      {/* Marigold Flowers Surrounding */}
      {[
        { cx: 32, cy: 84, color: '#F59E0B' },
        { cx: 60, cy: 92, color: '#D97706' },
        { cx: 88, cy: 84, color: '#F59E0B' },
      ].map((f, i) => (
        <g key={i}>
          <circle cx={f.cx} cy={f.cy} r="10" fill={f.color} stroke="#B88646" strokeWidth="1" />
          <circle cx={f.cx} cy={f.cy} r="6" fill="#FDE047" />
          <circle cx={f.cx} cy={f.cy} r="2.5" fill="#641C28" />
        </g>
      ))}

      {/* Turmeric Spoon / Shubh Tilak */}
      <path
        d="M60 22 C64 24 64 36 60 40 C56 36 56 24 60 22 Z"
        fill="#E4B64D"
        stroke="#8A5A20"
        strokeWidth="1"
      />
      <circle cx="60" cy="20" r="2.5" fill="#641C28" />
    </svg>
  );
}

/**
 * Mehendi Ceremony SVG:
 * Intricate henna mandala, paisley (kalka/ambi), and floral vines in Temple Green & Antique Gold.
 */
export function MehendiCeremonyMotif({ className = '', size = 110, style }: MotifProps) {
  return (
    <svg
      className={`ceremony-motif mehendi-motif ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mehendi Ceremony Motif"
      style={{
        display: 'block',
        marginInline: 'auto',
        overflow: 'visible',
        ...style,
      }}
    >
      <title>Traditional Henna & Paisley Art</title>
      <defs>
        <radialGradient id="mehendiGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#263D31" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#641C28" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Green Halo Background */}
      <circle cx="60" cy="60" r="50" fill="url(#mehendiGlow)" stroke="#263D31" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="44" stroke="#D9B66F" strokeWidth="1" strokeDasharray="3 3" />

      {/* Center Henna Mandala */}
      <circle cx="60" cy="60" r="7" fill="#263D31" stroke="#D9B66F" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="3" fill="#D9B66F" />

      {/* Traditional Kalka / Paisley / Mango Curved Motif */}
      <path
        d="M60 22 C76 22 86 36 80 52 C76 64 62 72 60 84 C58 72 44 64 40 52 C34 36 44 22 60 22 Z"
        fill="#263D31"
        stroke="#D9B66F"
        strokeWidth="1.8"
      />
      <path
        d="M60 28 C70 32 74 44 68 54 C64 62 60 68 60 76 C60 68 56 62 52 54 C46 44 50 32 60 28 Z"
        stroke="#B88646"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Henna Dotted Spirals */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <circle cx="60" cy="36" r="2.2" fill="#D9B66F" />
          <path d="M57 32 Q 60 28, 63 32" stroke="#D9B66F" strokeWidth="1" />
        </g>
      ))}

      {/* Vine Leaf Accents */}
      <path d="M30 84 C22 80 20 70 30 68 C34 74 34 80 30 84 Z" fill="#263D31" stroke="#D9B66F" strokeWidth="1" />
      <path d="M90 84 C98 80 100 70 90 68 C86 74 86 80 90 84 Z" fill="#263D31" stroke="#D9B66F" strokeWidth="1" />

      {/* Henna Dots Floral Border */}
      <circle cx="60" cy="98" r="3" fill="#D9B66F" />
      <circle cx="48" cy="94" r="2" fill="#D9B66F" />
      <circle cx="72" cy="94" r="2" fill="#D9B66F" />
    </svg>
  );
}

/**
 * Sangeet Ceremony SVG:
 * Traditional Gujarati Garbo (earthen pot with diya perforations) & crossed Dandiya sticks with bells.
 */
export function SangeetCeremonyMotif({ className = '', size = 110, style }: MotifProps) {
  return (
    <svg
      className={`ceremony-motif sangeet-motif ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sangeet Garba Motif"
      style={{
        display: 'block',
        marginInline: 'auto',
        overflow: 'visible',
        ...style,
      }}
    >
      <title>Traditional Garbo Diya & Dandiya Sticks</title>
      <defs>
        <radialGradient id="garbaFlame" cx="50%" cy="70%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#FDE047" />
          <stop offset="70%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#641C28" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stickGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8EBDD" />
          <stop offset="50%" stopColor="#D9B66F" />
          <stop offset="100%" stopColor="#B88646" />
        </linearGradient>
      </defs>

      {/* Radiant Glow */}
      <circle cx="60" cy="65" r="48" fill="rgba(217, 182, 111, 0.12)" stroke="#B88646" strokeWidth="1" strokeDasharray="3 3" />

      {/* Crossed Dandiya Sticks Behind */}
      <line x1="22" y1="20" x2="98" y2="100" stroke="url(#stickGold)" strokeWidth="6" strokeLinecap="round" />
      <line x1="22" y1="20" x2="98" y2="100" stroke="#641C28" strokeWidth="2" strokeDasharray="6 6" />

      <line x1="98" y1="20" x2="22" y2="100" stroke="url(#stickGold)" strokeWidth="6" strokeLinecap="round" />
      <line x1="98" y1="20" x2="22" y2="100" stroke="#641C28" strokeWidth="2" strokeDasharray="6 6" />

      {/* Dandiya Grips & Bells */}
      <circle cx="22" cy="20" r="4" fill="#B88646" stroke="#F8EBDD" strokeWidth="1.2" />
      <circle cx="98" cy="20" r="4" fill="#B88646" stroke="#F8EBDD" strokeWidth="1.2" />

      {/* Sacred Garbo Pot (Clay Pot with Intricate Perforations) */}
      <path
        d="M44 48 C44 44 76 44 76 48 L72 54 C84 62 86 78 78 88 C70 98 50 98 42 88 C34 78 36 62 48 54 Z"
        fill="#42121D"
        stroke="#D9B66F"
        strokeWidth="2"
      />
      <ellipse cx="60" cy="48" rx="16" ry="4" fill="#641C28" stroke="#D9B66F" strokeWidth="1.2" />

      {/* Perforations on Garbo (Glowing Holes) */}
      {[
        { cx: 60, cy: 64, r: 3 },
        { cx: 52, cy: 72, r: 2.5 },
        { cx: 68, cy: 72, r: 2.5 },
        { cx: 60, cy: 80, r: 2.5 },
        { cx: 46, cy: 80, r: 2 },
        { cx: 74, cy: 80, r: 2 },
      ].map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="#FDE047" stroke="#EA580C" strokeWidth="0.8" />
      ))}

      {/* Divine Diya Flame on Top of Garbo */}
      <path
        d="M60 28 C64 36 66 42 60 48 C54 42 56 36 60 28 Z"
        fill="url(#garbaFlame)"
        stroke="#EA580C"
        strokeWidth="1"
      />
      <circle cx="60" cy="44" r="2.5" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Wedding Ceremony SVG:
 * Traditional 4-pillar Vedic Mandap, sacred kalash, floral toran, and holy Agni kunda.
 */
export function MandapCeremonyMotif({ className = '', size = 120, style }: MotifProps) {
  return (
    <svg
      className={`ceremony-motif mandap-motif ${className}`}
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sacred Wedding Mandap"
      style={{
        display: 'block',
        marginInline: 'auto',
        overflow: 'visible',
        ...style,
      }}
    >
      <title>Traditional Vedic Wedding Mandap & Sacred Fire</title>
      <defs>
        <linearGradient id="mandapGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8EBDD" />
          <stop offset="50%" stopColor="#D9B66F" />
          <stop offset="100%" stopColor="#B88646" />
        </linearGradient>
        <radialGradient id="agniFlame" cx="50%" cy="75%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#FDE047" />
          <stop offset="75%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo Background */}
      <circle cx="70" cy="70" r="62" fill="rgba(66, 18, 29, 0.4)" stroke="#B88646" strokeWidth="1" strokeDasharray="4 4" />

      {/* Mandap Canopy Roof Arch */}
      <path
        d="M18 42 Q 70 14, 122 42 L116 48 Q 70 24, 24 48 Z"
        fill="url(#mandapGold)"
        stroke="#42121D"
        strokeWidth="1.5"
      />

      {/* Top Kalash with Coconut and Mango Leaves */}
      <path d="M70 10 L73 18 L67 18 Z" fill="#D9B66F" stroke="#42121D" strokeWidth="1" />
      <circle cx="70" cy="22" r="5" fill="url(#mandapGold)" stroke="#641C28" strokeWidth="1" />
      <circle cx="70" cy="9" r="2" fill="#641C28" />

      {/* 4 Sacred Pillars (Stambha) with ornate carvings */}
      {/* Outer Left */}
      <rect x="22" y="44" width="8" height="66" rx="2" fill="url(#mandapGold)" stroke="#42121D" strokeWidth="1" />
      {/* Inner Left */}
      <rect x="42" y="44" width="7" height="66" rx="2" fill="url(#mandapGold)" stroke="#42121D" strokeWidth="1" />
      {/* Inner Right */}
      <rect x="91" y="44" width="7" height="66" rx="2" fill="url(#mandapGold)" stroke="#42121D" strokeWidth="1" />
      {/* Outer Right */}
      <rect x="110" y="44" width="8" height="66" rx="2" fill="url(#mandapGold)" stroke="#42121D" strokeWidth="1" />

      {/* Pillar Bases and Capital Rings */}
      {[22, 42, 91, 110].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="44" width={x === 22 || x === 110 ? 12 : 11} height="4" fill="#641C28" />
          <rect x={x - 2} y="106" width={x === 22 || x === 110 ? 12 : 11} height="5" fill="#641C28" />
        </g>
      ))}

      {/* Toran Garland Across Pillars */}
      <path
        d="M24 50 Q 55 58, 70 50 Q 85 58, 116 50"
        stroke="#D9B66F"
        strokeWidth="1.5"
        strokeDasharray="2 3"
      />

      {/* Mandap Floor Plinth */}
      <rect x="12" y="110" width="116" height="8" rx="3" fill="#641C28" stroke="#D9B66F" strokeWidth="1.5" />

      {/* Sacred Agni Kunda (Havan Kunda) */}
      <polygon points="52,106 88,106 82,92 58,92" fill="#B88646" stroke="#42121D" strokeWidth="1.5" />
      <polygon points="56,92 84,92 80,84 60,84" fill="#641C28" stroke="#D9B66F" strokeWidth="1" />

      {/* Sacred Agni Flame */}
      <path
        d="M70 62 C76 72 78 80 70 86 C62 80 64 72 70 62 Z"
        fill="url(#agniFlame)"
        stroke="#EA580C"
        strokeWidth="1"
      />
      <circle cx="70" cy="80" r="3" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Reception Ceremony SVG:
 * Grand royal arch with ornate chandelier and floral garlands.
 */
export function ReceptionCeremonyMotif({ className = '', size = 110, style }: MotifProps) {
  return (
    <svg
      className={`ceremony-motif reception-motif ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Royal Reception Motif"
      style={{
        display: 'block',
        marginInline: 'auto',
        overflow: 'visible',
        ...style,
      }}
    >
      <title>Royal Reception Chandelier & Arch</title>
      <defs>
        <linearGradient id="receptionGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8EBDD" />
          <stop offset="50%" stopColor="#D9B66F" />
          <stop offset="100%" stopColor="#B88646" />
        </linearGradient>
      </defs>

      {/* Grand Architectural Archway */}
      <path
        d="M20 105 L20 50 C20 28 40 18 60 18 C80 18 100 28 100 50 L100 105"
        stroke="url(#receptionGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="rgba(66, 18, 29, 0.3)"
      />
      <path
        d="M26 105 L26 52 C26 34 42 24 60 24 C78 24 94 34 94 52 L94 105"
        stroke="#D9B66F"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* Ornate Crystal Chandelier */}
      <line x1="60" y1="24" x2="60" y2="40" stroke="#D9B66F" strokeWidth="2" />
      <path d="M46 44 Q 60 52, 74 44" stroke="url(#receptionGold)" strokeWidth="2" fill="none" />
      <path d="M52 50 Q 60 56, 68 50" stroke="url(#receptionGold)" strokeWidth="1.5" fill="none" />

      {/* Crystal Teardrops */}
      {[
        { x: 46, y: 46 },
        { x: 53, y: 52 },
        { x: 60, y: 62 },
        { x: 67, y: 52 },
        { x: 74, y: 46 },
      ].map((drop, i) => (
        <g key={i}>
          <line x1={drop.x} y1={drop.y - 4} x2={drop.x} y2={drop.y} stroke="#D9B66F" strokeWidth="1" />
          <circle cx={drop.x} cy={drop.y + 2} r="2.2" fill="#F8EBDD" stroke="#B88646" strokeWidth="0.8" />
        </g>
      ))}

      {/* Flanking Floral Garlands */}
      <circle cx="20" cy="50" r="5" fill="#B88646" stroke="#D9B66F" strokeWidth="1" />
      <circle cx="100" cy="50" r="5" fill="#B88646" stroke="#D9B66F" strokeWidth="1" />

      {/* Base Carpet & Step */}
      <line x1="12" y1="105" x2="108" y2="105" stroke="url(#receptionGold)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Venue Map Pin SVG:
 * Architectural Palace / Mandap Pin Motif for offline-safe Venue map card.
 */
export function VenueMapPinMotif({ className = '', size = 96, style }: MotifProps) {
  return (
    <svg
      className={`venue-map-pin ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Royal Venue Map Artwork"
      style={{
        display: 'block',
        marginInline: 'auto',
        overflow: 'visible',
        ...style,
      }}
    >
      <title>Royal Palace Venue Architectural Marker</title>
      <defs>
        <linearGradient id="mapGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8EBDD" />
          <stop offset="50%" stopColor="#D9B66F" />
          <stop offset="100%" stopColor="#B88646" />
        </linearGradient>
      </defs>

      {/* Surrounding Map Compass Circle */}
      <circle cx="50" cy="50" r="44" stroke="url(#mapGold)" strokeWidth="1.5" fill="rgba(66, 18, 29, 0.6)" />
      <circle cx="50" cy="50" r="40" stroke="#D9B66F" strokeWidth="1" strokeDasharray="2 3" />

      {/* Royal Palace / Mandap Dome Structure */}
      {/* Main Dome */}
      <path
        d="M50 20 C42 28 38 38 38 48 L62 48 C62 38 58 28 50 20 Z"
        fill="url(#mapGold)"
        stroke="#42121D"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="18" r="2.5" fill="#641C28" stroke="#D9B66F" strokeWidth="1" />

      {/* Palace Arcade Arches */}
      <rect x="30" y="48" width="40" height="26" fill="#42121D" stroke="url(#mapGold)" strokeWidth="1.5" />
      <path d="M35 74 L35 60 C35 55 41 55 41 60 L41 74" fill="#641C28" stroke="#D9B66F" strokeWidth="1" />
      <path d="M46 74 L46 58 C46 52 54 52 54 58 L54 74" fill="#641C28" stroke="#D9B66F" strokeWidth="1" />
      <path d="M59 74 L59 60 C59 55 65 55 65 60 L65 74" fill="#641C28" stroke="#D9B66F" strokeWidth="1" />

      {/* Palace Base Steps */}
      <line x1="24" y1="74" x2="76" y2="74" stroke="url(#mapGold)" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="78" x2="80" y2="78" stroke="url(#mapGold)" strokeWidth="2.5" strokeLinecap="round" />

      {/* Location Pin Indicator Drop */}
      <circle cx="50" cy="86" r="3.5" fill="#D9B66F" stroke="#641C28" strokeWidth="1.2" />
    </svg>
  );
}
