import { getHeroImageUrl } from '../lib/media.js';

/**
 * Hero visual. Shows your own photo if you add src/assets/hero.jpg (or .png/.webp);
 * otherwise shows an elegant illustrated beauty-product composition.
 */
export default function ProductVisual() {
  const heroImage = getHeroImageUrl();

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
      {/* Arched backdrop */}
      <div className="absolute inset-0 rounded-t-[999px] rounded-b-[2.5rem] bg-gradient-to-b from-blush-200 via-blush-100 to-beige shadow-lift" />
      <div className="absolute inset-3 rounded-t-[999px] rounded-b-[2rem] border border-cocoa/15" />

      {heroImage ? (
        <img
          src={heroImage}
          alt="VEYORA UGC beauty product content"
          className="absolute inset-0 h-full w-full rounded-t-[999px] rounded-b-[2.5rem] object-cover"
          loading="eager"
        />
      ) : (
        <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustration of lipstick, serum bottle and blush compact">
          <defs>
            <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="1" stopColor="#F4D3D0" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* soft sun */}
          <circle cx="200" cy="170" r="90" fill="#FBF6F0" opacity="0.55" />

          {/* podium */}
          <ellipse cx="200" cy="420" rx="150" ry="26" fill="#D8C5AE" opacity="0.55" />
          <rect x="60" y="392" width="280" height="30" rx="15" fill="#E9DCCB" />

          {/* serum bottle (float) */}
          <g className="animate-float" style={{ transformOrigin: 'center' }}>
            <rect x="92" y="250" width="86" height="144" rx="20" fill="url(#glass)" stroke="#4A3029" strokeWidth="2" />
            <rect x="120" y="224" width="30" height="26" fill="#D8C5AE" stroke="#4A3029" strokeWidth="2" />
            <path d="M135 224 L135 186 Q135 172 150 172" fill="none" stroke="#4A3029" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="152" cy="172" rx="14" ry="16" fill="#EBB8B5" stroke="#4A3029" strokeWidth="2" />
            <rect x="106" y="290" width="58" height="48" rx="8" fill="#FAE6E4" stroke="#4A3029" strokeWidth="1.5" />
            <path d="M118 308 H152 M118 322 H142" stroke="#8A6A5C" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* lipstick (float slow) */}
          <g className="animate-float-slow" style={{ transformOrigin: 'center' }}>
            <rect x="214" y="320" width="56" height="74" rx="8" fill="#E9DCCB" stroke="#4A3029" strokeWidth="2" />
            <rect x="222" y="284" width="40" height="36" rx="4" fill="#D8C5AE" stroke="#4A3029" strokeWidth="2" />
            <path d="M226 284 L226 232 Q242 212 258 232 L258 284 Z" fill="#DE9A98" stroke="#4A3029" strokeWidth="2" strokeLinejoin="round" />
            <path d="M232 240 Q238 232 244 238" fill="none" stroke="#FBF6F0" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </g>

          {/* blush compact */}
          <g>
            <ellipse cx="318" cy="392" rx="46" ry="12" fill="#D8C5AE" stroke="#4A3029" strokeWidth="2" />
            <path d="M272 392 V372 Q272 356 318 356 Q364 356 364 372 V392" fill="#E9DCCB" stroke="#4A3029" strokeWidth="2" />
            <ellipse cx="318" cy="372" rx="36" ry="9" fill="#EBB8B5" stroke="#4A3029" strokeWidth="1.5" />
          </g>

          {/* sparkles */}
          <g stroke="#4A3029" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
            <path d="M310 110 v18 M301 119 h18" />
            <path d="M84 150 v12 M78 156 h12" />
            <path d="M340 220 v10 M335 225 h10" />
          </g>
        </svg>
      )}

      {/* small caption card */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ivory/95 px-5 py-2 shadow-soft backdrop-blur">
        <span className="eyebrow">Beauty · Skincare · Lifestyle</span>
      </div>
    </div>
  );
}
