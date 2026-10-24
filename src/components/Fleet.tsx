import { Users, Briefcase, ArrowRight, Info } from 'lucide-react';
import { vehicles } from '@/config/site';
import { SectionHeading } from './SectionHeading';
import { useEnquiry } from './EnquiryModal';

export function Fleet() {
  const { openTripEnquiry } = useEnquiry();

  return (
    <section id="fleet" className="section-pad relative bg-ink-900/40">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Our Cars & Rental Rates"
          title={
            <>
              A Fleet for Every <span className="gold-text italic">Journey</span>
            </>
          }
          description="Transparent starting rates per kilometre. Final trip charges depend on the route, trip type and applicable terms — confirmed by our team before you travel."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((v) => (
            <article
              key={v.id}
              className="card-luxe reveal group flex flex-col hover:-translate-y-1.5 hover:border-champagne-400/30 hover:shadow-[0_30px_60px_-30px_rgba(212,175,55,0.35)]"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={v.image}
                  alt={v.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-850 via-ink-850/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <span className="rounded-full border border-champagne-400/40 bg-ink-950/70 px-3 py-1 text-xs font-medium text-champagne-200 backdrop-blur-md">
                    {v.rateNote}
                  </span>
                  <span className="font-display text-2xl font-semibold text-white">{v.rate}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-white">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{v.description}</p>

                <div className="mt-5 flex items-center gap-5 text-xs text-white/55">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-champagne-300" />
                    {v.passengers} seats
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-champagne-300" />
                    {v.luggage}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openTripEnquiry({ vehicle: v.id })}
                  className="btn-gold mt-6 w-full"
                >
                  Book This Car
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="reveal mx-auto mt-8 flex max-w-2xl items-start gap-2 text-xs leading-relaxed text-white/45">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-300/70" />
          Rates shown are starting per-kilometre rates and are indicative only. Final charges vary
          based on distance, trip type, driver allowance, tolls and applicable taxes. Our team
          confirms the exact fare before your trip begins.
        </p>
      </div>
    </section>
  );
}
