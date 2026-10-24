import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLockBody } from '@/lib/hooks';

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink-950/80 px-4 py-10 backdrop-blur-md sm:items-center sm:py-16"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="card-luxe animate-fadeUp relative w-full max-w-2xl border-champagne-400/20 bg-ink-850 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition-colors hover:border-champagne-400/50 hover:text-champagne-200"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="border-b border-white/[0.06] px-6 pt-7 pb-5 sm:px-8">
          <p className="eyebrow">AURA Signatures</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-1.5 text-sm text-white/55">{subtitle}</p>}
        </div>
        <div className="px-6 py-6 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
