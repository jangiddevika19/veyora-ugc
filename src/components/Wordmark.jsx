/** VEYORA UGC logo wordmark with a small "V" monogram. */
export default function Wordmark({ className = '', size = 'md' }) {
  const text = size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-2xl';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path
          d="M10 12 L20 29 L30 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`font-display font-semibold leading-none tracking-[0.18em] ${text}`}>
        VEYORA
        <span className="ml-2 font-sans text-[0.55em] font-normal tracking-luxe text-mocha">UGC</span>
      </span>
    </span>
  );
}
