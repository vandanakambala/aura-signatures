const emblemAsset = '/assets/images/AURA_Signatures_AS_Emblem_Transparent.png';

export function Logo({ className = '' }: { className?: string; compact?: boolean }) {
  return (
    <a
      href="#home"
      className={`group flex shrink-0 items-center gap-2.5 sm:gap-3 ${className}`}
      aria-label="AURA SIGNATURES — home"
    >
      <img
        src={emblemAsset}
        alt="AURA SIGNATURES gold AS monogram"
        className="h-12 w-12 shrink-0 object-contain object-center transition-transform duration-500 group-hover:scale-[1.03] sm:h-[58px] sm:w-[58px]"
      />
      <span className="flex min-w-0 flex-col justify-center leading-none">
        <span className="font-display text-[25px] font-semibold tracking-[0.08em] text-champagne-300 sm:text-[29px]">
          AURA
        </span>
        <span className="mt-1.5 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.28em] text-champagne-300 sm:text-[9px] sm:tracking-[0.34em]">
          Signatures
        </span>
      </span>
    </a>
  );
}
