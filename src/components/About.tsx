import { Quote } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { siteConfig } from '@/config/site';
import { useEnquiry } from './EnquiryModal';

export function About() {
  const { openTripEnquiry } = useEnquiry();

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-champagne-500/10 blur-[110px]" />
      <div className="container-luxe relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image collage */}
          <div className="reveal relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&h=700&w=560"
                alt="Premium car interior"
                loading="lazy"
                className="mt-10 h-64 w-full rounded-2xl border border-white/10 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/33576908/pexels-photo-33576908.jpeg?auto=compress&cs=tinysrgb&h=700&w=560"
                alt="Luxury SUV in scenic landscape"
                loading="lazy"
                className="h-64 w-full rounded-2xl border border-white/10 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl border border-champagne-400/25 bg-ink-850/95 px-7 py-4 text-center shadow-xl backdrop-blur-md">
              <p className="font-display text-2xl font-semibold gold-text">AURA</p>
              <p className="text-[10px] uppercase tracking-luxe text-white/50">Signatures</p>
            </div>
          </div>

          {/* Copy */}
          <div className="reveal">
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title={
                <>
                  Travel, <span className="gold-text italic">Crafted With Care.</span>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/65 sm:text-base">
              <p>
                AURA Signatures is a premium travel and hospitality service based in{' '}
                {siteConfig.location}. We bring together self-drive and chauffeur-driven car rentals,
                outstation journeys, airport transfers, hotel bookings and fully customised tour
                packages under one roof.
              </p>
              <p>
                Our focus is simple: comfortable journeys, convenient travel arrangements and
                personalised service. We believe a great trip isn't only about the destination —
                it's about how you get there, where you stay and how every detail is handled along
                the way.
              </p>
              <p>
                Whether you're planning a quick airport drop, a family holiday or a multi-day
                pilgrimage, our team works closely with you to plan the route, choose the right
                vehicle and arrange the right stay — so you can travel with confidence and arrive
                refreshed.
              </p>
            </div>

            <blockquote className="mt-8 flex gap-4 rounded-2xl border border-white/[0.06] bg-ink-850/70 p-6">
              <Quote className="h-6 w-6 shrink-0 text-champagne-400" />
              <p className="font-display text-lg italic leading-snug text-white/80">
                {siteConfig.tagline}
              </p>
            </blockquote>

            <button type="button" onClick={() => openTripEnquiry()} className="btn-gold mt-8">
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
