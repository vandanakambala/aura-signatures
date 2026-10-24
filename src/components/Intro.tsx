import { Sparkles, ShieldCheck, Clock, Headset } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { TripEnquiryForm } from './TripEnquiryForm';

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Trusted & Professional',
    body: 'Experienced chauffeurs, well-maintained vehicles and transparent, upfront pricing.',
  },
  {
    icon: Clock,
    title: 'Punctual, Always',
    body: 'On-time pickups for airport transfers, outstation trips and every important journey.',
  },
  {
    icon: Headset,
    title: 'Personal Service',
    body: 'A dedicated team that plans every detail around your schedule and preferences.',
  },
];

export function Intro() {
  return (
    <section className="section-pad relative">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Welcome to AURA Signatures"
          title={
            <>
              Discover Travel, <span className="gold-text italic">Redefined.</span>
            </>
          }
          description="At AURA Signatures, we believe every journey should feel considered. From a quick airport drop to a multi-day family holiday, we bring together comfortable rides, convenient arrangements and genuine hospitality — so you travel with ease and arrive in style."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="card-luxe reveal group p-7 hover:-translate-y-1 hover:border-champagne-400/25"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300 transition-transform duration-500 group-hover:scale-110">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/55">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Inline enquiry form */}
        <div className="mt-16 grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <p className="eyebrow mb-3 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-champagne-300" />
              Plan in minutes
            </p>
            <h3 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Tell us where you want to go.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              Fill in your journey details and our team will reach out to confirm availability and
              share a transparent quote. Prefer to chat? Submit the form and a WhatsApp message is
              prepared for you instantly.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-white/55">
              {[
                'Self-drive & chauffeur-driven options',
                'Outstation, local and airport transfers',
                'Hotel stays and full tour packages',
                'Final charges confirmed before your trip',
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="card-luxe reveal border-champagne-400/15 bg-ink-850/90 p-6 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] sm:p-8">
            <h4 className="font-display text-2xl font-semibold text-white">Trip Enquiry</h4>
            <p className="mt-1 text-xs text-white/45">Fields marked * are required.</p>
            <div className="mt-5">
              <TripEnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
