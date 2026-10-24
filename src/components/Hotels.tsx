import { BedDouble } from 'lucide-react';
import { hotelDestinations } from '@/config/site';
import { SectionHeading } from './SectionHeading';
import { HotelEnquiryForm } from './HotelEnquiryForm';

export function Hotels() {
  return (
    <section id="hotels" className="section-pad relative bg-ink-900/40">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Hotel & Room Bookings"
          title={
            <>
              Stay in <span className="gold-text italic">Comfort</span>
            </>
          }
          description="From budget-friendly rooms to luxury suites, we help you find the right stay. Tell us your destination and dates — our team will confirm availability and pricing for you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Destination cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {hotelDestinations.map((d) => (
              <article
                key={d.name}
                className="card-luxe reveal group relative h-56 overflow-hidden hover:-translate-y-1 hover:border-champagne-400/30"
              >
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center gap-2 text-champagne-300">
                    <BedDouble className="h-4 w-4" />
                    <span className="text-[10px] uppercase tracking-luxe2">Stay</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white">{d.name}</h3>
                </div>
              </article>
            ))}
            <p className="reveal text-xs leading-relaxed text-white/45 sm:col-span-2">
              Destination images are illustrative. Availability and pricing will be confirmed by our
              team based on your dates and preferences.
            </p>
          </div>

          {/* Hotel enquiry form */}
          <div className="card-luxe reveal border-champagne-400/15 bg-ink-850/90 p-6 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">
                <BedDouble className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">Hotel Enquiry</h3>
                <p className="text-xs text-white/45">Fields marked * are required.</p>
              </div>
            </div>
            <div className="mt-6">
              <HotelEnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
