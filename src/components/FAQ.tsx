import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '@/config/site';
import { SectionHeading } from './SectionHeading';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad relative bg-ink-900/40">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Good to Know"
          title={
            <>
              Frequently Asked <span className="gold-text italic">Questions</span>
            </>
          }
          description="Everything you need to know about booking with AURA Signatures. Still have a question? Reach us on WhatsApp."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`card-luxe reveal overflow-hidden transition-colors ${
                  isOpen ? 'border-champagne-400/25' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-medium text-white sm:text-lg">
                    {f.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-white/60 sm:px-6">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
