interface SpinnerProps {
  /** Size and colour classes, as for an icon (for example "w-4 h-4 text-[#36135d]"). Defaults to the current text colour. */
  className?: string;
}

/** Small Thyaga spinner for buttons and inline status: a sweeping arc around a pulsing centre. */
export default function Spinner({ className = 'w-4 h-4' }: SpinnerProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`thy-spinner shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.18" strokeWidth="3" />
      <path className="thy-spinner-arc" d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle className="thy-spinner-core" cx="12" cy="12" r="2.8" fill="currentColor" />
    </svg>
  );
}
