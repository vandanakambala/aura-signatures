import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  return (
    <div
      className={`reveal max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2
        className={`heading-display text-3xl sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : ''}`}
      >
        {title}
      </h2>
      <div
        className={`mt-5 ${align === 'center' ? 'mx-auto' : ''} gold-line`}
      />
      {description && (
        <p className="mt-5 text-sm leading-relaxed text-white/60 sm:text-base">{description}</p>
      )}
    </div>
  );
}
