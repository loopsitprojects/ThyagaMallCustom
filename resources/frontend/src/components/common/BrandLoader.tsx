interface BrandLoaderProps {
  /** Extra classes for spacing (for example "mb-2") */
  className?: string;
  /** Width in pixels; the height follows */
  size?: number;
  /** "deal" uses the flash-sale red instead of the brand purple */
  tone?: 'brand' | 'deal';
  /** Read out by screen readers */
  label?: string;
}

const TONES = {
  brand: { from: '#5b1a8f', to: '#36135d' },
  deal: { from: '#f43f5e', to: '#b91c1c' },
};

/** Thyaga page and section loader: a gift box that hops, with its lid popping and a shadow that breathes. */
export default function BrandLoader({ className = '', size = 44, tone = 'brand', label = 'Loading' }: BrandLoaderProps) {
  const colours = TONES[tone];
  const gradientId = `thy-loader-${tone}`;

  return (
    <span role="status" aria-label={label} className={`inline-flex flex-col items-center ${className}`}>
      <svg width={size} height={size * 1.15} viewBox="0 0 48 56" fill="none" aria-hidden="true" className="thy-loader overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={colours.from} />
            <stop offset="1" stopColor={colours.to} />
          </linearGradient>
        </defs>
        <ellipse className="thy-loader-shadow" cx="24" cy="52" rx="15" ry="2.6" fill="#36135d" opacity="0.18" />
        <g className="thy-loader-box">
          <rect x="9" y="22" width="30" height="24" rx="4" fill={`url(#${gradientId})`} />
          <rect x="21.5" y="22" width="5" height="24" fill="#f5c04a" />
          <g className="thy-loader-lid">
            <rect x="6" y="15" width="36" height="9" rx="3" fill={`url(#${gradientId})`} />
            <rect x="21" y="15" width="6" height="9" fill="#f8d27a" />
            <path d="M24 15c-3-6-10-8-11-4s6 4 11 4Zm0 0c3-6 10-8 11-4s-6 4-11 4Z" fill="#f5c04a" stroke="#e0a82e" strokeWidth="1" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
      <span className="thy-loader-dots mt-1.5 flex gap-1" aria-hidden="true">
        <i style={{ background: colours.from }} />
        <i style={{ background: '#f5c04a' }} />
        <i style={{ background: colours.to }} />
      </span>
    </span>
  );
}
