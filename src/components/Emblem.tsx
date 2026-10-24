export function Emblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="emblemGold" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f6edd6" />
          <stop offset="0.5" stopColor="#d4af37" />
          <stop offset="1" stopColor="#a37e22" />
        </linearGradient>
      </defs>
      <path
        d="M32 2L38 24H60L42 38L49 60L32 46L15 60L22 38L4 24H26L32 2Z"
        stroke="url(#emblemGold)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="rgba(212,175,55,0.06)"
      />
      <circle cx="32" cy="32" r="6" stroke="url(#emblemGold)" strokeWidth="1.5" />
      <path d="M32 26V20M32 38V44M26 32H20M38 32H44" stroke="url(#emblemGold)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
