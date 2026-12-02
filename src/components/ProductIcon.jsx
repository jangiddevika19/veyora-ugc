/** Simple illustrated beauty-product icons used in video placeholders. */
export default function ProductIcon({ type = 'blush', className = '' }) {
  const stroke = '#4A3029';
  const common = { fill: 'none', stroke, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

  const shapes = {
    blush: (
      <>
        <circle cx="60" cy="68" r="34" fill="#F4D3D0" {...common} />
        <circle cx="60" cy="68" r="22" fill="#EBB8B5" {...common} />
        <path d="M44 66 Q60 50 76 66" {...common} opacity="0.6" />
        <rect x="30" y="100" width="60" height="8" rx="4" fill="#E9DCCB" {...common} />
      </>
    ),
    lipstick: (
      <>
        <rect x="44" y="70" width="32" height="40" rx="4" fill="#E9DCCB" {...common} />
        <rect x="48" y="52" width="24" height="18" rx="2" fill="#D8C5AE" {...common} />
        <path d="M50 52 L50 32 Q60 22 70 32 L70 52 Z" fill="#DE9A98" {...common} />
      </>
    ),
    serum: (
      <>
        <rect x="40" y="56" width="40" height="54" rx="8" fill="#F5ECE2" {...common} />
        <rect x="52" y="44" width="16" height="12" fill="#D8C5AE" {...common} />
        <path d="M60 44 L60 28 Q60 22 66 22" {...common} />
        <ellipse cx="60" cy="22" rx="7" ry="8" fill="#EBB8B5" {...common} />
        <rect x="48" y="72" width="24" height="18" rx="3" fill="#FAE6E4" {...common} />
      </>
    ),
    sunscreen: (
      <>
        <path d="M42 108 L46 52 Q60 44 74 52 L78 108 Z" fill="#F5ECE2" {...common} />
        <rect x="46" y="38" width="28" height="14" rx="3" fill="#D8C5AE" {...common} />
        <circle cx="60" cy="80" r="9" fill="#F4D3D0" {...common} />
        <path d="M60 64 L60 60 M60 100 L60 96 M44 80 L48 80 M72 80 L76 80" {...common} opacity="0.7" />
      </>
    ),
    facewash: (
      <>
        <rect x="38" y="52" width="44" height="58" rx="10" fill="#FAE6E4" {...common} />
        <rect x="50" y="36" width="20" height="16" rx="3" fill="#D8C5AE" {...common} />
        <path d="M60 36 L60 26 L72 26" {...common} />
        <circle cx="60" cy="82" r="10" fill="#F5ECE2" {...common} />
        <circle cx="82" cy="40" r="4" {...common} opacity="0.6" />
        <circle cx="92" cy="54" r="2.5" {...common} opacity="0.6" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden="true">
      {shapes[type] ?? shapes.blush}
    </svg>
  );
}
