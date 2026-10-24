import {
  ShieldCheck,
  Wallet,
  MapPinned,
  Users,
  Headphones,
  CalendarClock,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Safe & Reliable',
    body: 'Well-maintained vehicles and experienced chauffeurs who put your safety first on every route.',
  },
  {
    icon: Wallet,
    title: 'Transparent Pricing',
    body: 'Clear per-kilometre rates with no hidden charges. Final fares confirmed before you travel.',
  },
  {
    icon: MapPinned,
    title: 'Local Expertise',
    body: 'Based in Vijayawada, we know the best routes, stops and stays across Andhra and beyond.',
  },
  {
    icon: Users,
    title: 'Made for Groups',
    body: 'From solo travellers to large families, we match the right vehicle to your group size.',
  },
  {
    icon: Headphones,
    title: 'Responsive Support',
    body: 'Reach us on WhatsApp or phone. Real people, prompt answers, throughout your journey.',
  },
  {
    icon: CalendarClock,
    title: 'Flexible Scheduling',
    body: 'One-way, round, local or airport — plan your trip around your timings, not ours.',
  },
];

export function WhyChoose() {
  return (
    <section className="section-pad relative overflow-hidden bg-ink-900/40">
      <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-champagne-500/10 blur-[100px]" />
      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Why AURA Signatures"
          title={
            <>
              The Difference is in the <span className="gold-text italic">Details</span>
            </>
          }
          description="We focus on comfortable journeys, convenient arrangements and personalised hospitality — the small things that turn a trip into a signature experience."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="card-luxe reveal group p-6 hover:-translate-y-1 hover:border-champagne-400/25"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300 transition-transform duration-500 group-hover:scale-110">
                  <r.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{r.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/55">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
