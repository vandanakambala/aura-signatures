import { useState } from 'react';
import { Menu, X, MessageCircle, Calendar } from 'lucide-react';
import { Logo } from './Logo';
import { useScrolled } from '@/lib/hooks';
import { siteConfig } from '@/config/site';
import { useEnquiry } from './EnquiryModal';
import { openWhatsApp } from '@/lib/whatsapp';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Our Cars', href: '#fleet' },
  { label: 'Hotel Bookings', href: '#hotels' },
  { label: 'Tour Packages', href: '#packages' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);
  const { openTripEnquiry } = useEnquiry();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-champagne-400/10 bg-ink-950/85 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-luxe flex h-16 items-center justify-between sm:h-20">
          <Logo />

          <div className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm font-medium tracking-wide text-white/75 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gradient-to-r from-champagne-400 to-champagne-200 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => openWhatsApp('Hello AURA Signatures, I would like to enquire about a booking.')}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/85 transition-all hover:border-champagne-400/40 hover:text-white"
            >
              <MessageCircle className="h-4 w-4 text-champagne-300" />
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => openTripEnquiry()}
              className="btn-gold px-5 py-2.5 text-xs"
            >
              <Calendar className="h-4 w-4" />
              Book Your Trip
            </button>
          </div>

          <button
            type="button"
            className="rounded-full border border-white/10 bg-white/[0.04] p-2.5 text-white lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[90] lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink-950/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col border-l border-champagne-400/15 bg-ink-900 shadow-2xl transition-transform duration-400 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-full border border-white/10 p-2 text-white/70"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col gap-1 px-4 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-white/80 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {l.label}
                <span className="h-1.5 w-1.5 rounded-full bg-champagne-400/40" />
              </a>
            ))}
          </div>
          <div className="mt-auto space-y-3 border-t border-white/[0.06] px-6 py-6">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openTripEnquiry();
              }}
              className="btn-gold w-full"
            >
              <Calendar className="h-4 w-4" />
              Book Your Trip
            </button>
            <button
              type="button"
              onClick={() =>
                openWhatsApp('Hello AURA Signatures, I would like to enquire about a booking.')
              }
              className="btn-ghost w-full"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </button>
            <p className="pt-2 text-center text-xs text-white/40">{siteConfig.locationShort}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
