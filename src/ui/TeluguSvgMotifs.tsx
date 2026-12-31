import React from 'react';

export const TeluguToranamBorder: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 800 54"
    fill="none"
    className={className}
    preserveAspectRatio="none"
  >
    <path d="M0 10 Q400 32 800 10" stroke="#C59B43" strokeWidth="2.2" />
    {Array.from({ length: 21 }).map((_, i) => {
      const x = 18 + i * 38.2;
      const sag = Math.sin((i / 20) * Math.PI) * 10;
      return (
        <g key={i} transform={`translate(${x}, ${11 + sag})`}>
          {/* Mango leaf */}
          <path
            d="M0 0 C7 11 5.5 26 0 36 C-5.5 26 -7 11 0 0 Z"
            fill="#1f4d28"
            stroke="#C59B43"
            strokeWidth="0.7"
          />
          {/* Alternating Marigold & Jasmine garland bead */}
          <circle cx="19" cy="2" r="5.2" fill={i % 2 === 0 ? '#d97706' : '#FAF6EE'} />
          {/* Tiny hanging brass bell every second leaf */}
          {i % 2 === 0 && (
            <path d="M-2.5 36 L2.5 36 L4 41 L-4 41 Z" fill="#C59B43" opacity="0.88" />
          )}
        </g>
      );
    })}
  </svg>
);

export const LotusCrestSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 120 72" fill="none" className={className}>
    <path
      d="M60 8 C69 24 67 42 60 54 C53 42 51 24 60 8 Z"
      stroke="#C59B43"
      strokeWidth="1.8"
      fill="rgba(197,155,67,0.2)"
    />
    <path
      d="M60 54 C46 44 37 28 40 16 C48 22 55 36 60 54 Z"
      stroke="#E6CFA3"
      strokeWidth="1.4"
      fill="rgba(74,14,28,0.4)"
    />
    <path
      d="M60 54 C74 44 83 28 80 16 C72 22 65 36 60 54 Z"
      stroke="#E6CFA3"
      strokeWidth="1.4"
      fill="rgba(74,14,28,0.4)"
    />
    <path d="M60 54 C36 52 20 38 18 26 C30 28 46 38 60 54 Z" stroke="#C59B43" strokeWidth="1.3" />
    <path d="M60 54 C84 52 100 38 102 26 C90 28 74 38 60 54 Z" stroke="#C59B43" strokeWidth="1.3" />
    <path d="M18 60 H102" stroke="#C59B43" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="60" cy="60" r="2.8" fill="#C59B43" />
  </svg>
);

export const MugguDividerSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 320 26" fill="none" className={className}>
    <path d="M12 13 H128 M192 13 H308" stroke="rgba(197,155,67,0.65)" strokeWidth="1.2" />
    <polygon points="160,3 170,13 160,23 150,13" stroke="#C59B43" strokeWidth="1.5" fill="#4A0E1C" />
    <circle cx="137" cy="13" r="2.2" fill="#C59B43" />
    <circle cx="183" cy="13" r="2.2" fill="#C59B43" />
    <circle cx="160" cy="13" r="2.4" fill="#FAF6EE" />
  </svg>
);

export const PortraitArchEmblemSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 220 260" fill="none" className={className}>
    <path
      d="M24 236 V104 C24 62 56 32 110 22 C164 32 196 62 196 104 V236 H24 Z"
      stroke="#C59B43"
      strokeWidth="1.6"
      fill="rgba(11, 59, 46, 0.35)"
    />
    <path
      d="M34 226 V108 C34 72 62 46 110 36 C158 46 186 72 186 108 V226 H34 Z"
      stroke="rgba(230,207,163,0.45)"
      strokeWidth="1"
    />
    {/* Stylized Pournakumbham / Kalasha silhouette */}
    <ellipse cx="110" cy="146" rx="22" ry="26" stroke="#C59B43" strokeWidth="1.6" fill="rgba(74,14,28,0.45)" />
    <path d="M96 122 H124 L118 112 H102 Z" stroke="#E6CFA3" strokeWidth="1.4" />
    <path d="M110 92 C117 100 116 110 110 114 C104 110 103 100 110 92 Z" fill="#C59B43" />
    <path d="M90 114 C97 106 104 108 107 113 M130 114 C123 106 116 108 113 113" stroke="#2d6a3e" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const HangingBrassBellsSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 120 140" fill="none" className={className}>
    <path d="M34 0 V58 M86 0 V44" stroke="#C59B43" strokeWidth="1.8" strokeDasharray="3 3" />
    {/* Left long temple ghanti */}
    <g className="bell-pendulum">
      <circle cx="34" cy="60" r="4" fill="#E6CFA3" stroke="#946F23" strokeWidth="1" />
      <path d="M34 64 C24 67 20 82 17 94 H51 C48 82 44 67 34 64 Z" fill="url(#brassGrad)" stroke="#E6CFA3" strokeWidth="1.2" />
      <ellipse cx="34" cy="95" rx="17" ry="3.5" fill="#946F23" />
      <circle cx="34" cy="100" r="3.4" fill="#E6CFA3" />
    </g>
    {/* Right shorter temple ghanti */}
    <g className="bell-pendulum bell-pendulum-slow">
      <circle cx="86" cy="46" r="3.5" fill="#E6CFA3" stroke="#946F23" strokeWidth="1" />
      <path d="M86 50 C78 52 75 64 72 74 H100 C97 64 94 52 86 50 Z" fill="url(#brassGrad)" stroke="#E6CFA3" strokeWidth="1.1" />
      <ellipse cx="86" cy="75" rx="14" ry="3" fill="#946F23" />
      <circle cx="86" cy="79" r="3" fill="#E6CFA3" />
    </g>
    <defs>
      <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E6CFA3" />
        <stop offset="55%" stopColor="#C59B43" />
        <stop offset="100%" stopColor="#7C5A18" />
      </linearGradient>
    </defs>
  </svg>
);

export const FloralCornerGarlandSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 180 140" fill="none" className={className}>
    {/* Jasmine vine arc */}
    <path d="M12 10 Q90 26 168 10" stroke="#C59B43" strokeWidth="1.5" opacity="0.7" />
    {/* Alternating marigold & jasmine hanging strands */}
    {[28, 62, 96, 130, 158].map((x, idx) => (
      <g key={x} transform={`translate(${x}, ${14 + (idx % 2) * 4})`}>
        <line x1="0" y1="0" x2="0" y2={38 + (idx % 3) * 14} stroke="rgba(230,207,163,0.65)" strokeWidth="1.2" />
        <circle cx="0" cy="12" r="5" fill="#FAF6EE" stroke="#E6CFA3" strokeWidth="0.8" />
        <circle cx="0" cy="24" r="6" fill={idx % 2 === 0 ? '#D97706' : '#FAF6EE'} />
        <circle cx="0" cy="36" r="4.8" fill="#FAF6EE" />
        {idx % 2 === 0 && (
          <path d="M0 42 C5 50 4 60 0 66 C-4 60 -5 50 0 42 Z" fill="#1F4D28" stroke="#C59B43" strokeWidth="0.7" />
        )}
      </g>
    ))}
  </svg>
);

export const GoldHeartLotusSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 120 110" fill="none" className={className}>
    <defs>
      <linearGradient id="goldHeartGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FAF6EE" />
        <stop offset="40%" stopColor="#E6CFA3" />
        <stop offset="75%" stopColor="#C59B43" />
        <stop offset="100%" stopColor="#8C661C" />
      </linearGradient>
    </defs>
    {/* Radiating outer lotus filigree petals */}
    <path d="M60 96 C28 84 14 58 20 34 C32 48 44 68 60 96 Z" stroke="url(#goldHeartGrad)" strokeWidth="1.5" fill="rgba(197,155,67,0.12)" />
    <path d="M60 96 C92 84 106 58 100 34 C88 48 76 68 60 96 Z" stroke="url(#goldHeartGrad)" strokeWidth="1.5" fill="rgba(197,155,67,0.12)" />
    <path d="M60 96 C18 92 8 72 10 54 C24 62 40 76 60 96 Z" stroke="#C59B43" strokeWidth="1.2" opacity="0.7" />
    <path d="M60 96 C102 92 112 72 110 54 C96 62 80 76 60 96 Z" stroke="#C59B43" strokeWidth="1.2" opacity="0.7" />
    {/* Refined central engraved heart filigree */}
    <path
      d="M60 82 C60 82 32 63 32 42 C32 30 42 22 52 26 C56 28 59 32 60 36 C61 32 64 28 68 26 C78 22 88 30 88 42 C88 63 60 82 60 82 Z"
      stroke="url(#goldHeartGrad)"
      strokeWidth="2.4"
      fill="rgba(74, 14, 28, 0.36)"
    />
    <path
      d="M60 73 C60 73 41 59 41 44 C41 37 46 32 52 34 C56 35 58 38 60 42 C62 38 64 35 68 34 C74 32 79 37 79 44 C79 59 60 73 60 73 Z"
      stroke="#FAF6EE"
      strokeWidth="1"
      opacity="0.78"
    />
    <circle cx="60" cy="18" r="2.6" fill="#E6CFA3" />
    <circle cx="60" cy="98" r="2.4" fill="#C59B43" />
  </svg>
);

export const TemplePillarFrameSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 96 420" fill="none" className={className} preserveAspectRatio="none">
    <defs>
      <linearGradient id="sandstoneGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#4c3828" />
        <stop offset="50%" stopColor="#7a5d43" />
        <stop offset="100%" stopColor="#35251a" />
      </linearGradient>
    </defs>
    {/* Carved South Indian Pushpa Bodigai capital */}
    <path d="M4 12 H92 L82 44 H14 Z" fill="url(#sandstoneGrad)" stroke="#C59B43" strokeWidth="1.4" />
    <rect x="16" y="44" width="64" height="332" fill="url(#sandstoneGrad)" stroke="rgba(197,155,67,0.55)" strokeWidth="1.2" />
    {/* Fluted pillar medallions */}
    <line x1="34" y1="54" x2="34" y2="366" stroke="rgba(230,207,163,0.35)" strokeWidth="1.4" />
    <line x1="62" y1="54" x2="62" y2="366" stroke="rgba(230,207,163,0.35)" strokeWidth="1.4" />
    <polygon points="48,118 58,132 48,146 38,132" stroke="#C59B43" strokeWidth="1.2" fill="rgba(74,14,28,0.35)" />
    <polygon points="48,256 58,270 48,284 38,270" stroke="#C59B43" strokeWidth="1.2" fill="rgba(74,14,28,0.35)" />
    {/* Carved pedestal base */}
    <path d="M10 376 H86 L94 416 H2 Z" fill="url(#sandstoneGrad)" stroke="#C59B43" strokeWidth="1.4" />
  </svg>
);

export const BrassNilavilakkuSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 80 150" fill="none" className={className}>
    <defs>
      <linearGradient id="lampBrassGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5E4BC" />
        <stop offset="50%" stopColor="#C59B43" />
        <stop offset="100%" stopColor="#7A5614" />
      </linearGradient>
    </defs>
    {/* Glowing diya flame */}
    <path
      d="M40 10 C45 20 46 28 40 34 C34 28 35 20 40 10 Z"
      fill="#FFD57A"
      className="svg-lamp-flame"
    />
    <path d="M40 16 C43 22 43 27 40 31 C37 27 37 22 40 16 Z" fill="#FFF7DF" />
    {/* Five-wick brass oil basin & kalasha finial */}
    <path d="M22 42 H58 L52 52 H28 Z" fill="url(#lampBrassGrad)" stroke="#E6CFA3" strokeWidth="0.9" />
    <path d="M36 32 H44 L42 42 H38 Z" fill="url(#lampBrassGrad)" />
    {/* Fluted pedestal stem */}
    <path d="M37 52 H43 L45 122 H35 Z" fill="url(#lampBrassGrad)" />
    <ellipse cx="40" cy="76" rx="7" ry="3" fill="#E6CFA3" opacity="0.7" />
    <ellipse cx="40" cy="100" rx="8" ry="3.2" fill="#E6CFA3" opacity="0.65" />
    {/* Tiered circular base */}
    <path d="M24 122 H56 L62 134 H18 Z" fill="url(#lampBrassGrad)" stroke="#E6CFA3" strokeWidth="0.9" />
    <rect x="14" y="134" width="52" height="6" rx="2" fill="#7A5614" stroke="#C59B43" strokeWidth="0.8" />
  </svg>
);

export const ProcessionFriezeSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 920 140" fill="none" className={className} preserveAspectRatio="xMidYMax meet">
    <defs>
      <linearGradient id="friezeGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E6CFA3" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#B88732" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#4F360E" stopOpacity="0.98" />
      </linearGradient>
    </defs>
    {/* Stone courtyard runner horizon line */}
    <line x1="16" y1="128" x2="904" y2="128" stroke="rgba(230,207,163,0.45)" strokeWidth="1.5" />

    {/* Ceremonial Kuththu Vilakku bearer (Left) */}
    <g transform="translate(88, 28)">
      <circle cx="24" cy="18" r="8" fill="url(#friezeGold)" />
      <path d="M14 29 C16 26 32 26 34 29 L38 66 L32 98 H16 L12 66 Z" fill="url(#friezeGold)" />
      <path d="M46 18 L52 24 L46 28 Z" fill="#FFD57A" />
      <line x1="46" y1="28" x2="46" y2="98" stroke="#E6CFA3" strokeWidth="2.4" />
      <line x1="36" y1="98" x2="56" y2="98" stroke="#C59B43" strokeWidth="2.4" />
    </g>

    {/* Nadaswaram Traditional Musician */}
    <g transform="translate(230, 26)">
      <circle cx="22" cy="18" r="8.5" fill="url(#friezeGold)" />
      <path d="M11 30 C14 27 30 27 33 30 L37 70 L32 100 H13 L9 70 Z" fill="url(#friezeGold)" />
      {/* Nadaswaram pipe raised at ceremonial angle */}
      <path d="M30 26 L76 14 L82 22 L32 31 Z" fill="#E6CFA3" stroke="#7A5614" strokeWidth="0.9" />
    </g>

    {/* Thavil Drummer */}
    <g transform="translate(362, 28)">
      <circle cx="24" cy="18" r="8.5" fill="url(#friezeGold)" />
      <path d="M12 30 C16 27 32 27 36 30 L40 68 L34 98 H14 L10 68 Z" fill="url(#friezeGold)" />
      {/* Horizontal Thavil barrel drum */}
      <ellipse cx="44" cy="48" rx="14" ry="10" fill="#4A0E1C" stroke="#E6CFA3" strokeWidth="1.6" />
    </g>

    {/* Royal Crimson-Gold Ceremonial Chatri Umbrella (Center Procession Focal) */}
    <g transform="translate(490, 8)">
      <path d="M14 48 Q64 16 114 48 Z" fill="#6B192C" stroke="#E6CFA3" strokeWidth="2" />
      <path d="M14 48 Q64 56 114 48" stroke="#E6CFA3" strokeWidth="2.2" />
      <line x1="64" y1="12" x2="64" y2="118" stroke="#C59B43" strokeWidth="2.8" />
      <circle cx="64" cy="10" r="4" fill="#FAF6EE" />
      {/* Hanging pearl/gold fringes */}
      {[24, 40, 56, 72, 88, 104].map((x) => (
        <line key={x} x1={x} y1="49" x2={x} y2="57" stroke="#E6CFA3" strokeWidth="1.4" />
      ))}
    </g>

    {/* Second Nadaswaram + Deepam Bearer (Right) */}
    <g transform="translate(658, 28)">
      <circle cx="24" cy="18" r="8.5" fill="url(#friezeGold)" />
      <path d="M12 30 C16 27 32 27 36 30 L39 68 L34 98 H14 L10 68 Z" fill="url(#friezeGold)" />
      <path d="M32 26 L74 16 L79 23 L33 30 Z" fill="#E6CFA3" stroke="#7A5614" strokeWidth="0.9" />
    </g>

    <g transform="translate(788, 30)">
      <circle cx="22" cy="18" r="8" fill="url(#friezeGold)" />
      <path d="M12 29 C16 26 28 26 32 29 L35 66 L30 96 H14 L10 66 Z" fill="url(#friezeGold)" />
      <path d="M44 18 L50 24 L44 28 Z" fill="#FFD57A" />
      <line x1="44" y1="28" x2="44" y2="96" stroke="#E6CFA3" strokeWidth="2.4" />
    </g>
  </svg>
);

/**
 * Physically-grounded royal brass finial stud + taut twisted silk cords / chains
 * connecting down to frame eyelet rings at natural angle tension (zero floating threads).
 */
export const PortraitSuspensionRigSvg: React.FC<{
  className?: string;
  variant?: 'groom' | 'bride';
}> = ({ className = '', variant = 'groom' }) => (
  <svg aria-hidden="true" viewBox="0 0 320 68" fill="none" className={className}>
    <defs>
      <linearGradient id={`rigGold_${variant}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FAF0D7" />
        <stop offset="48%" stopColor="#C59B43" />
        <stop offset="100%" stopColor="#7C5A18" />
      </linearGradient>
    </defs>

    {/* Subtle wall contact drop shadows beneath cords */}
    <path
      d="M160 15 L44 65 M160 15 L276 65"
      stroke="rgba(0,0,0,0.34)"
      strokeWidth={variant === 'bride' ? '3.4' : '4.2'}
      strokeLinecap="round"
    />

    {variant === 'groom' ? (
      <>
        {/* Taut twisted deep-maroon & zari silk cords */}
        <path d="M160 13 L44 63 M160 13 L276 63" stroke="#5A1020" strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M160 13 L44 63 M160 13 L276 63"
          stroke="#EAD3A8"
          strokeWidth="1.2"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
      </>
    ) : (
      <>
        {/* Fine antique-gold beaded temple chains */}
        <path d="M160 13 L44 63 M160 13 L276 63" stroke={`url(#rigGold_${variant})`} strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M160 13 L44 63 M160 13 L276 63"
          stroke="#FFF7DF"
          strokeWidth="2.8"
          strokeDasharray="0.8 6.5"
          strokeLinecap="round"
        />
      </>
    )}

    {/* Wall-mounted upper brass lotus rosette bracket + finial nail */}
    <circle cx="160" cy="13" r="10.5" fill="#2E1610" stroke={`url(#rigGold_${variant})`} strokeWidth="2" />
    <circle cx="160" cy="13" r="5.5" fill={`url(#rigGold_${variant})`} />
    <circle cx="160" cy="13" r="2" fill="#4A0E1C" />

    {/* Left & right forged eyelet shackles anchored directly onto upper frame shoulders */}
    <circle cx="44" cy="63" r="5" fill="#2E1610" stroke={`url(#rigGold_${variant})`} strokeWidth="2" />
    <circle cx="276" cy="63" r="5" fill="#2E1610" stroke={`url(#rigGold_${variant})`} strokeWidth="2" />
  </svg>
);

/**
 * Corner jasmine & marigold floral tuck crafted strictly for outer frame moldings.
 */
export const CornerFloralAccentSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className={className}>
    <path d="M14 78 C20 50 46 22 80 14" stroke="#2D6A3E" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M18 76 C12 62 18 52 28 54 C24 64 20 72 18 76 Z" fill="#1F4D28" stroke="#C59B43" strokeWidth="0.7" />
    <path d="M52 26 C56 14 68 12 72 20 C64 24 58 26 52 26 Z" fill="#1F4D28" stroke="#C59B43" strokeWidth="0.7" />
    <circle cx="26" cy="66" r="7.5" fill="#D97706" stroke="#EAD3A8" strokeWidth="1" />
    <circle cx="42" cy="48" r="6.5" fill="#FAF6EE" stroke="#E6CFA3" strokeWidth="1" />
    <circle cx="62" cy="30" r="7" fill="#D97706" stroke="#EAD3A8" strokeWidth="1" />
    <circle cx="42" cy="48" r="2.2" fill="#C59B43" />
    <circle cx="76" cy="18" r="4.5" fill="#FAF6EE" />
  </svg>
);

/**
 * Carved South Indian brass & rosewood temple architrave pediment attached directly
 * to the top lintel of the Groom's royal portrait frame.
 */
export const GroomPedimentCrestSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 320 46" fill="none" className={className}>
    <defs>
      <linearGradient id="groomPedimentGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FAF0D7" />
        <stop offset="45%" stopColor="#C59B43" />
        <stop offset="100%" stopColor="#7C5A18" />
      </linearGradient>
    </defs>
    {/* Carved stepped lintel sill resting flush on top frame */}
    <path d="M24 44 L44 30 H276 L296 44 Z" fill="#2B140E" stroke="url(#groomPedimentGold)" strokeWidth="1.4" />
    {/* Stepped central Kudu / temple crest arch */}
    <path
      d="M112 30 C122 14 140 8 160 6 C180 8 198 14 208 30 Z"
      fill="#4A0E1C"
      stroke="url(#groomPedimentGold)"
      strokeWidth="1.6"
    />
    <path
      d="M132 30 C138 19 149 14 160 13 C171 14 182 19 188 30 Z"
      fill="#114738"
      stroke="#EAD3A8"
      strokeWidth="1.1"
    />
    {/* Engraved Kalasha finial tip at apex */}
    <circle cx="160" cy="4" r="3" fill="url(#groomPedimentGold)" />
    <path d="M160 16 L165 23 L160 28 L155 23 Z" fill="#EAD3A8" />
    {/* Flanking engraved floral scrolls */}
    <path d="M56 37 Q82 28 106 37 M214 37 Q238 28 264 37" stroke="#EAD3A8" strokeWidth="1.2" opacity="0.72" />
    <circle cx="52" cy="37" r="2.2" fill="#C59B43" />
    <circle cx="268" cy="37" r="2.2" fill="#C59B43" />
  </svg>
);

/**
 * Engraved traditional South Indian Pournakumbham medallion plaque for the Groom plinth.
 */
export const GroomPlinthCrestSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 180 34" fill="none" className={className}>
    <line x1="8" y1="17" x2="64" y2="17" stroke="rgba(234,211,168,0.58)" strokeWidth="1.1" />
    <line x1="116" y1="17" x2="172" y2="17" stroke="rgba(234,211,168,0.58)" strokeWidth="1.1" />
    {/* Central Kalasha vessel engraving */}
    <ellipse cx="90" cy="21" rx="8.5" ry="7.5" fill="#4A0E1C" stroke="#C59B43" strokeWidth="1.3" />
    <path d="M84 14 H96 L93 11 H87 Z" stroke="#EAD3A8" strokeWidth="1.1" />
    <path d="M90 4 C93 8 92.5 11 90 12.5 C87.5 11 87 8 90 4 Z" fill="#C59B43" />
    <circle cx="72" cy="17" r="2" fill="#EAD3A8" />
    <circle cx="108" cy="17" r="2" fill="#EAD3A8" />
  </svg>
);

/**
 * Ornate Royal Burgundy-Maroon & Antique-Gold Palace Pediment Arch Canopy.
 * Features central Kalasha finial, symmetrical lotus scroll spandrels, and delicate jewel accent.
 */
export const PalaceArchCrownSvg: React.FC<{
  className?: string;
  variant: 'groom' | 'bride';
}> = ({ className = '', variant }) => {
  const gemFill = variant === 'groom' ? '#134E3E' : '#9B243D';
  const accentFill = variant === 'groom' ? '#C59B43' : '#E5B49A';

  return (
    <svg aria-hidden="true" viewBox="0 0 400 94" fill="none" className={className}>
      <defs>
        <linearGradient id={`palaceGold_${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAF0D7" />
          <stop offset="45%" stopColor="#C59B43" />
          <stop offset="100%" stopColor="#7C5A18" />
        </linearGradient>
        <linearGradient id={`palaceBurgundy_${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D1326" />
          <stop offset="65%" stopColor="#4A0A18" />
          <stop offset="100%" stopColor="#2F060F" />
        </linearGradient>
      </defs>

      {/* Main Stepped Palace Arch Tympanum */}
      <path
        d="M16 90 L30 68 C78 66 130 52 168 30 C180 23 191 16 200 10 C209 16 220 23 232 30 C270 52 322 66 370 68 L384 90 Z"
        fill={`url(#palaceBurgundy_${variant})`}
        stroke={`url(#palaceGold_${variant})`}
        strokeWidth="2"
      />

      {/* Inner Floral Scrollwork Fret Border */}
      <path
        d="M34 84 C84 78 138 62 174 38 C186 30 194 24 200 19 C206 24 214 30 226 38 C262 62 316 78 366 84"
        stroke={accentFill}
        strokeWidth="1.2"
        opacity="0.78"
      />

      {/* Symmetrical Filigree Botanical Vine Scrolls */}
      <path
        d="M68 78 C92 66 112 72 128 58 M116 68 C134 54 152 54 166 44 M332 78 C308 66 288 72 272 58 M284 68 C266 54 248 54 234 44"
        stroke={`url(#palaceGold_${variant})`}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.82"
      />
      <circle cx="96" cy="69" r="2.2" fill="#FAF0D7" opacity="0.8" />
      <circle cx="144" cy="54" r="2.2" fill="#FAF0D7" opacity="0.8" />
      <circle cx="304" cy="69" r="2.2" fill="#FAF0D7" opacity="0.8" />
      <circle cx="256" cy="54" r="2.2" fill="#FAF0D7" opacity="0.8" />

      {/* Central Royal Kalasha Crest Medallion */}
      <circle cx="200" cy="54" r="19" fill="#3B0814" stroke={`url(#palaceGold_${variant})`} strokeWidth="1.8" />
      <circle cx="200" cy="54" r="13" fill={gemFill} stroke="#EAD3A8" strokeWidth="1.1" />
      <path
        d="M200 44 L204 51 L200 64 L196 51 Z"
        fill="#FAF0D7"
        opacity="0.92"
      />

      {/* Apex Kalasha Finial Spire */}
      <circle cx="200" cy="5.5" r="4" fill={`url(#palaceGold_${variant})`} />
      <path d="M196 11 L200 7 L204 11 Z" fill="#FAF0D7" />

      {/* Horizontal Cornice Molding Anchoring to Column Capitals */}
      <rect x="8" y="86" width="384" height="7" rx="2" fill="#3A0915" stroke={`url(#palaceGold_${variant})`} strokeWidth="1.4" />
    </svg>
  );
};

/**
 * Carved Traditional South Indian Palace Pillar Flanking the Portrait Arch.
 */
export const PalaceCarvedPillarSvg: React.FC<{
  className?: string;
  variant: 'groom' | 'bride';
}> = ({ className = '', variant }) => (
  <svg aria-hidden="true" viewBox="0 0 56 360" fill="none" className={className} preserveAspectRatio="none">
    <defs>
      <linearGradient id={`colBody_${variant}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#3B0915" />
        <stop offset="28%" stopColor="#7C182D" />
        <stop offset="55%" stopColor="#B88732" />
        <stop offset="82%" stopColor="#651023" />
        <stop offset="100%" stopColor="#2B050D" />
      </linearGradient>
      <linearGradient id={`colGold_${variant}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#8C661C" />
        <stop offset="50%" stopColor="#FAF0D7" />
        <stop offset="100%" stopColor="#7C5A18" />
      </linearGradient>
    </defs>

    {/* Upper Carved Lotus Bracket Capital */}
    <path d="M4 4 H52 L46 28 H10 Z" fill={`url(#colBody_${variant})`} stroke={`url(#colGold_${variant})`} strokeWidth="1.5" />
    <rect x="8" y="28" width="40" height="8" rx="2" fill={`url(#colGold_${variant})`} />

    {/* Fluted Burgundy & Antique-Gold Shaft */}
    <rect x="13" y="36" width="30" height="288" fill={`url(#colBody_${variant})`} stroke="#C59B43" strokeWidth="1.1" />
    <line x1="21" y1="42" x2="21" y2="318" stroke="rgba(250,240,215,0.42)" strokeWidth="1.2" />
    <line x1="28" y1="42" x2="28" y2="318" stroke="rgba(197,155,67,0.68)" strokeWidth="1.4" />
    <line x1="35" y1="42" x2="35" y2="318" stroke="rgba(250,240,215,0.42)" strokeWidth="1.2" />

    {/* Carved Ornamental Medallion Rings Mid-Shaft */}
    <rect x="11" y="96" width="34" height="10" rx="2" fill={`url(#colGold_${variant})`} stroke="#3B0915" strokeWidth="0.9" />
    <polygon points="28,170 35,180 28,190 21,180" fill="#EAD3A8" stroke="#4A0E1C" strokeWidth="1" />
    <rect x="11" y="252" width="34" height="10" rx="2" fill={`url(#colGold_${variant})`} stroke="#3B0915" strokeWidth="0.9" />

    {/* Stepped Sculpted Base Pedestal */}
    <rect x="8" y="324" width="40" height="9" rx="2" fill={`url(#colGold_${variant})`} />
    <path d="M10 333 H46 L53 356 H3 Z" fill={`url(#colBody_${variant})`} stroke={`url(#colGold_${variant})`} strokeWidth="1.5" />
  </svg>
);

/**
 * Multi-Cusped Antique-Gold & Burgundy Mehrab Arch Fillet Framing Top Aperture Spandrels.
 */
export const PalaceCuspedArchOverlaySvg: React.FC<{
  className?: string;
  variant: 'groom' | 'bride';
}> = ({ className = '', variant }) => (
  <svg aria-hidden="true" viewBox="0 0 300 120" fill="none" className={className} preserveAspectRatio="none">
    <defs>
      <linearGradient id={`archSpandrel_${variant}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4A0B19" />
        <stop offset="100%" stopColor="#6E1529" />
      </linearGradient>
    </defs>

    {/* Solid Upper Corner Spandrels Masking into Cusped Arch Curve */}
    <path
      d="M0 0 H300 V102 C276 74 252 60 226 52 C214 38 206 24 150 16 C94 24 86 38 74 52 C48 60 24 74 0 102 Z"
      fill={`url(#archSpandrel_${variant})`}
    />
    {/* Crisp Scalloped Antique-Gold Floral Cusped Arch Rim */}
    <path
      d="M2 100 C18 76 34 62 52 58 C66 44 82 36 102 36 C118 22 134 16 150 14 C166 16 182 22 198 36 C218 36 234 44 248 58 C266 62 282 76 298 100"
      stroke="#EAD3A8"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M6 106 C22 83 38 69 55 65 C69 51 85 43 104 43 C120 29 135 23 150 21 C165 23 180 29 196 43 C215 43 231 51 245 65 C262 69 278 83 294 106"
      stroke="#C59B43"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.9"
    />

    {/* Corner Filigree Floral Rosettes Inside Burgundy Spandrels */}
    <circle cx="34" cy="28" r="10" stroke="#C59B43" strokeWidth="1.1" fill="rgba(234,211,168,0.12)" />
    <circle cx="34" cy="28" r="3.2" fill="#EAD3A8" />
    <circle cx="266" cy="28" r="10" stroke="#C59B43" strokeWidth="1.1" fill="rgba(234,211,168,0.12)" />
    <circle cx="266" cy="28" r="3.2" fill="#EAD3A8" />
  </svg>
);
