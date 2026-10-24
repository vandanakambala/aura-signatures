import { ArrowRight } from 'lucide-react';
import { tourPackages } from '@/config/site';
import { SectionHeading } from './SectionHeading';
import { useEnquiry } from './EnquiryModal';

export function Packages() {
  const { openPackageEnquiry } = useEnquiry();

  return (
    <section id="packages" className="section-pad relative">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Tour Packages"
          title={
            <>
              Curated <span className="gold-text italic">Journeys</span>
            </>
          }
          description="Whether it's a family holiday, a spiritual pilgrimage or a romantic escape, each package is tailored to your dates, group and budget. These are illustrative examples — your itinerary is designed on enquiry."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tourPackages.map((p) => (
            <article
              key={p.id}
              className="card-luxe reveal group flex flex-col hover:-translate-y-1.5 hover:border-champagne-400/30 hover:shadow-[0_30px_60px_-30px_rgba(212,175,55,0.3)]"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-850 via-ink-850/30 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-champagne-400/40 bg-ink-950/70 px-3 py-1 text-[10px] font-medium uppercase tracking-luxe2 text-champagne-200 backdrop-blur-md">
                  {p.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{p.description}</p>
                <button
                  type="button"
                  onClick={() => openPackageEnquiry(p.title)}
                  className="btn-ghost mt-5 w-full"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="reveal mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-white/45">
          Package images are illustrative. Itineraries, inclusions and pricing are customised based
          on your preferences and confirmed by our team. We do not display invented prices as fixed
          offers.
        </p>
      </div>
    </section>
  );
}
