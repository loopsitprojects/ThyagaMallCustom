/**
 * A small Santa hat drawn over the header logo's gift box, switched on in Admin → Christmas Effects.
 * Drawn as an inline SVG so it stays sharp at every logo size.
 */
export default function ChristmasHat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true" focusable="false" className={className}>
      <path d="M14 60 C18 34 38 11 68 9 C79 8.4 88 13 91 23 C84 21 76 23 72 31 C68 41 73 51 84 60 Z" fill="#d6242f" />
      <path d="M68 9 C79 8.4 88 13 91 23 C84 21 76 23 72 31 C69 37 70 44 74 50 C62 42 60 22 68 9 Z" fill="#a8141e" />
      <rect x="6" y="54" width="86" height="17" rx="8.5" fill="#ffffff" stroke="#e5e7eb" strokeWidth="1.5" />
      <circle cx="90" cy="24" r="8.5" fill="#ffffff" stroke="#e5e7eb" strokeWidth="1.5" />
    </svg>
  );
}
