import { MapPin, Phone, Mail, MessageCircle, ArrowUp, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Logo } from './Logo';
import { openWhatsApp } from '@/lib/whatsapp';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Cars', href: '#fleet' },
  { label: 'Hotel Bookings', href: '#hotels' },
  { label: 'Tour Packages', href: '#packages' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-champagne-400/10 bg-ink-950 bg-grain">
      <div className="container-luxe py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              {siteConfig.tagline} Premium car rentals, hotel bookings and curated tour packages from
              {siteConfig.locationShort}.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-champagne-400/40 hover:text-champagne-200"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-champagne-400/40 hover:text-champagne-200"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="label-luxe mb-4">Explore</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/55 transition-colors hover:text-champagne-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="label-luxe mb-4">Our Services</p>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li>Self-Drive Car Rentals</li>
              <li>Chauffeur-Driven Cars</li>
              <li>Outstation Trips</li>
              <li>Airport Transfers</li>
              <li>Hotel & Room Bookings</li>
              <li>Custom Tour Packages</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="label-luxe mb-4">Reach Us</p>
            <ul className="space-y-3 text-sm text-white/55">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-300" />
                {siteConfig.location}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-champagne-300" />
                <a href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, '')}`} className="hover:text-champagne-200">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-champagne-300" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-champagne-200">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => openWhatsApp('Hello AURA Signatures, I would like to enquire.')}
              className="btn-ghost mt-4 w-full"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Booking
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {siteConfig.brand}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Crafted with care in Vijayawada, Andhra Pradesh.
          </p>
          <a
            href="#home"
            className="flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-champagne-200"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
