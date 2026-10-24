import { Calendar, ChevronRight, Car, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useEnquiry } from './EnquiryModal';

const heroImages = [
  'https://images.pexels.com/photos/36203514/pexels-photo-36203514.jpeg?auto=compress&cs=tinysrgb&h=1400&w=2000',
  'https://images.pexels.com/photos/35319488/pexels-photo-35319488.jpeg?auto=compress&cs=tinysrgb&h=1400&w=2000',
  'https://images.pexels.com/photos/4713816/pexels-photo-4713816.jpeg?auto=compress&cs=tinysrgb&h=1400&w=2000',
];

export function Hero() {
  const { openTripEnquiry } = useEnquiry();

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background slideshow (CSS crossfade via stacked layers) */}
      <div className="absolute inset-0">
        {heroImages.map((src, i) => (
          <div
            key={src}
            className="absolute inset-0 animate-kenburns opacity-0"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              animationDelay: `${i * 6}s`,
              animationDuration: '18s',
              animationIterationCount: 'infinite',
              animationFillMode: 'both',
              animationName: 'kenburns, fadeIn, fadeIn',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/55 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/30 to-transparent" />
        <div className="absolute inset-0 bg-grain opacity-60" />
      </div>

      <div className="container-luxe relative z-10 pt-28 pb-16 sm:pt-32">
        <div className="max-w-3xl">
          <div className="reveal is-visible flex items-center gap-3">
            <span className="gold-line w-10" />
            <span className="eyebrow">{siteConfig.locationShort}</span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Travel
            <br className="sm:hidden" /> <span className="gold-text italic">Beyond</span> Ordinary.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
            {siteConfig.tagline} Premium self-drive and chauffeur-driven journeys, outstation
            escapes, airport transfers, hotel stays and curated tour packages — crafted around you.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={() => openTripEnquiry()} className="btn-gold">
              <Calendar className="h-4 w-4" />
              Book Your Journey
            </button>
            <a href="#fleet" className="btn-ghost">
              <Car className="h-4 w-4" />
              Explore Our Fleet
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          {/* Stat strip */}
          <div className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
            {[
              { value: '3', label: 'Vehicle Classes' },
              { value: '24/7', label: 'Booking Support' },
              { value: '₹12/km', label: 'Starting Rate' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-semibold text-champagne-200 sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/45">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Location badge bottom-right */}
      <div className="absolute bottom-6 right-6 z-10 hidden items-center gap-2 rounded-full border border-white/10 bg-ink-900/70 px-4 py-2 backdrop-blur-md sm:flex">
        <MapPin className="h-3.5 w-3.5 text-champagne-300" />
        <span className="text-xs tracking-wide text-white/70">{siteConfig.location}</span>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[10px] uppercase tracking-luxe text-white/40">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-champagne-400/80 to-transparent" />
      </div>
    </section>
  );
}
