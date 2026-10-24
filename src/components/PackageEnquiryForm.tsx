import { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildPackageWhatsAppMessage, openWhatsApp, validateIndianMobile } from '@/lib/whatsapp';

type Props = {
  presetPackage?: string;
  onSuccess?: () => void;
};

type Errors = Partial<Record<'name' | 'mobile' | 'package' | 'travelDate' | 'passengers', string>>;

export function PackageEnquiryForm({ presetPackage, onSuccess }: Props) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [pkg, setPkg] = useState(presetPackage ?? '');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = 'Please enter your name.';
    if (!mobile.trim()) e.mobile = 'Please enter your mobile number.';
    else if (!validateIndianMobile(mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (!pkg.trim()) e.package = 'Please enter a package or destination.';
    if (!travelDate) e.travelDate = 'Choose a preferred travel date.';
    if (passengers && Number(passengers) < 1) e.passengers = 'Enter a valid traveller count.';
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate();
    setErrors(e2);
    if (Object.keys(e2).length > 0) return;

    setSubmitting(true);
    const message = buildPackageWhatsAppMessage({
      name,
      mobile,
      package: pkg,
      travelDate,
      passengers,
      notes,
    });
    try {
      openWhatsApp(message);
    } catch {
      /* best-effort */
    }
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      onSuccess?.();
    }, 400);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center px-2 py-6 text-center">
        <CheckCircle2 className="h-14 w-14 text-champagne-400" />
        <h4 className="mt-5 font-display text-2xl font-semibold text-white">Enquiry Submitted</h4>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
          Your tour package enquiry has been received. Our team will contact you to design your
          itinerary and confirm details.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setMobile('');
            setPkg('');
            setTravelDate('');
            setPassengers('');
            setNotes('');
          }}
          className="btn-ghost mt-6"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name} required>
          <input
            className="input-luxe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Karthik Naidu"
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

      <Field label="Package / Destination" error={errors.package} required>
        <input
          className="input-luxe"
          value={pkg}
          onChange={(e) => setPkg(e.target.value)}
          placeholder="e.g. Family Holiday — Araku Valley"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Preferred Travel Date" error={errors.travelDate} required>
          <input
            type="date"
            min={today}
            className="input-luxe [color-scheme:dark]"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
          />
        </Field>
        <Field label="Number of Travellers" error={errors.passengers}>
          <input
            type="number"
            min={1}
            max={30}
            className="input-luxe"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            placeholder="e.g. 4"
            inputMode="numeric"
          />
        </Field>
      </div>

      <Field label="Notes">
        <textarea
          className="input-luxe min-h-[88px] resize-y"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Preferred duration, budget range, special interests, etc."
        />
      </Field>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button type="submit" disabled={submitting} className="btn-gold flex-1">
          <Send className="h-4 w-4" />
          {submitting ? 'Submitting…' : 'Submit Enquiry'}
        </button>
        <button
          type="button"
          onClick={() => {
            const e2 = validate();
            setErrors(e2);
            if (Object.keys(e2).length > 0) return;
            openWhatsApp(
              buildPackageWhatsAppMessage({
                name,
                mobile,
                package: pkg,
                travelDate,
                passengers,
                notes,
              }),
            );
          }}
          className="btn-ghost flex-1"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </button>
      </div>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-white/45">
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-300/70" />
        Itineraries are customised based on your preferences. Our team will contact you on {siteConfig.phoneDisplay} to finalise the package.
      </p>
    </form>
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
