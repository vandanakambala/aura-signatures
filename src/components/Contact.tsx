import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteConfig, enquiryTypes } from '@/config/site';
import { submitGeneralEnquiry } from '@/lib/submissions';
import { SectionHeading } from './SectionHeading';
import { buildContactWhatsAppMessage, openWhatsApp, validateIndianMobile } from '@/lib/whatsapp';

type Errors = Partial<Record<'name' | 'mobile' | 'enquiryType' | 'message', string>>;

export function Contact() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [enquiryType, setEnquiryType] = useState(enquiryTypes[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = 'Please enter your name.';
    if (!mobile.trim()) e.mobile = 'Please enter your mobile number.';
    else if (!validateIndianMobile(mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (!message.trim()) e.message = 'Please enter your message.';
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate();
    setErrors(e2);
    setSubmitError('');
    if (Object.keys(e2).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitGeneralEnquiry({
        enquiryType,
        name,
        mobile,
        details: { message },
      });
      if (!result.saved) throw new Error('Enquiry was not saved.');
      setSubmitted(true);
    } catch (error) {
      console.error('contact enquiry submission failed', error);
      const message = error instanceof Error && error.message ? error.message : 'We could not save your message. Please try again or use WhatsApp instead.';
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Let's Plan Your <span className="gold-text italic">Next Journey</span>
            </>
          }
          description="Reach out with any question or enquiry. Our team responds promptly and personally — no call centres, no scripts."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact info */}
          <div className="reveal space-y-4">
            <div className="card-luxe p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="label-luxe mb-1">Location</p>
                  <p className="text-sm leading-relaxed text-white/75">{siteConfig.location}</p>
                  <a
                    href={siteConfig.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs font-medium text-champagne-200 underline-offset-4 hover:underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="card-luxe p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="label-luxe mb-3">Management Contacts</p>
                  <div className="space-y-4">
                    {siteConfig.managementContacts.map((contact) => (
                      <div key={contact.tel}>
                        <p className="text-sm font-semibold text-white">{contact.name}</p>
                        <p className="text-xs text-white/45">{contact.role}</p>
                        <a href={`tel:${contact.tel}`} className="mt-1 block text-sm text-champagne-200 hover:text-white">
                          {contact.phone}
                        </a>
                        <div className="mt-2 flex gap-2">
                          <a href={`tel:${contact.tel}`} className="btn-ghost px-3 py-2 text-xs"><Phone className="h-3.5 w-3.5" /> Call</a>
                          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-ghost px-3 py-2 text-xs"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card-luxe p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="label-luxe mb-1">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-white/75 transition-colors hover:text-champagne-200"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsApp('Hello AURA Signatures, I would like to enquire about a booking.')
              }
              className="btn-ghost w-full"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </button>
          </div>

          {/* Contact form */}
          <div className="card-luxe reveal border-champagne-400/15 bg-ink-850/90 p-6 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-14 w-14 text-champagne-400" />
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                  Message Sent
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
                  Thank you for reaching out. Our team will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setMobile('');
                    setMessage('');
                  }}
                  className="btn-ghost mt-6"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full Name" error={errors.name} required>
                    <input
                      className="input-luxe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Mobile Number" error={errors.mobile} required>
                    <input
                      className="input-luxe"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      inputMode="tel"
                      autoComplete="tel"
                    />
                  </Field>
                </div>

                <Field label="Enquiry Type" error={errors.enquiryType} required>
                  <select
                    className="input-luxe"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                  >
                    {enquiryTypes.map((t) => (
                      <option key={t} value={t} className="bg-ink-900">
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Message" error={errors.message} required>
                  <textarea
                    className="input-luxe min-h-[120px] resize-y"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your trip, stay or any question you have."
                  />
                </Field>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button type="submit" disabled={submitting} className="btn-gold flex-1">
                    <Send className="h-4 w-4" />
                    {submitting ? 'Sending…' : 'Send Message'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const e2 = validate();
                      setErrors(e2);
                      if (Object.keys(e2).length > 0) return;
                      openWhatsApp(
                        buildContactWhatsAppMessage({ name, mobile, enquiryType, message }),
                      );
                    }}
                    className="btn-ghost flex-1"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send via WhatsApp
                  </button>
                </div>

                <p className={`flex items-start gap-2 text-xs leading-relaxed ${submitError ? 'text-red-300/90' : 'text-white/45'}`}>
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-300/70" />
                  {submitError || 'Your message is forwarded to our team. We do not share your details with third parties.'}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="label-luxe">
        {label}
        {required && <span className="ml-1 text-champagne-400">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-300/90">{error}</p>}
    </div>
  );
}
