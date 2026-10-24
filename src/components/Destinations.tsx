import { ArrowRight } from 'lucide-react';
import { destinations } from '@/config/site';
import { SectionHeading } from './SectionHeading';
import { useEnquiry } from './EnquiryModal';

export function Destinations() {
  const { openTripEnquiry } = useEnquiry();

  return (
    <section id="destinations" className="section-pad relative">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Popular Destinations"
          title={
            <>
              Where Will You Go <span className="gold-text italic">Next?</span>
            </>
          }
          description="A few of the routes our travellers love — each reachable in comfort from Vijayawada. Don't see your destination? Just ask us."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d) => (
            <article
              key={d.name}
              className="card-luxe reveal group relative h-80 overflow-hidden hover:-translate-y-1.5 hover:border-champagne-400/30"
            >
              <img
                src={d.image}
                alt={d.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] uppercase tracking-luxe2 text-champagne-300">
                  {d.region}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white">{d.name}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-white/60 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {d.blurb}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openTripEnquiry({ destination: d.name, tripType: 'Round Trip' })
                  }
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-champagne-200 opacity-0 transition-all duration-500 group-hover:opacity-100"
                >
                  Plan this trip
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
