import { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, MessageCircle } from 'lucide-react';
import { hotelDestinations } from '@/config/site';
import { buildHotelWhatsAppMessage, openWhatsApp, validateIndianMobile } from '@/lib/whatsapp';

type Props = {
  presetDestination?: string;
  onSuccess?: () => void;
};

type Errors = Partial<
  Record<'name' | 'mobile' | 'destination' | 'checkin' | 'checkout' | 'guests' | 'rooms', string>
>;

export function HotelEnquiryForm({ presetDestination, onSuccess }: Props) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [destination, setDestination] = useState(presetDestination ?? '');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('');
  const [rooms, setRooms] = useState('');
  const [budget, setBudget] = useState('');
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
    if (!destination.trim()) e.destination = 'Please enter a destination.';
    if (!checkin) e.checkin = 'Choose a check-in date.';
    if (!checkout) e.checkout = 'Choose a check-out date.';
    else if (checkout <= checkin) e.checkout = 'Check-out must be after check-in.';
    if (guests && Number(guests) < 1) e.guests = 'Enter a valid guest count.';
    if (rooms && Number(rooms) < 1) e.rooms = 'Enter a valid room count.';
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate();
    setErrors(e2);
    if (Object.keys(e2).length > 0) return;

    setSubmitting(true);
    const message = buildHotelWhatsAppMessage({
      name,
      mobile,
      destination,
      checkin,
      checkout,
      guests,
      rooms,
      budget,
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
          Your hotel booking enquiry has been received. Our team will contact you to confirm
          availability and pricing for your stay.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setMobile('');
            setDestination('');
            setCheckin('');
            setCheckout('');
            setGuests('');
            setRooms('');
            setBudget('');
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
            placeholder="e.g. Priya Sharma"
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

      <Field label="Destination" error={errors.destination} required>
        <input
          className="input-luxe"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          list="hotel-dests"
          placeholder="e.g. Goa"
        />
        <datalist id="hotel-dests">
          {hotelDestinations.map((d) => (
            <option key={d.name} value={d.name} />
          ))}
        </datalist>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Check-in Date" error={errors.checkin} required>
          <input
            type="date"
            min={today}
            className="input-luxe [color-scheme:dark]"
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
          />
        </Field>
        <Field label="Check-out Date" error={errors.checkout} required>
          <input
            type="date"
            min={checkin || today}
            className="input-luxe [color-scheme:dark]"
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Guests" error={errors.guests}>
          <input
            type="number"
            min={1}
            max={30}
            className="input-luxe"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            placeholder="e.g. 2"
            inputMode="numeric"
          />
        </Field>
        <Field label="Rooms" error={errors.rooms}>
          <input
            type="number"
            min={1}
            max={10}
            className="input-luxe"
            value={rooms}
            onChange={(e) => setRooms(e.target.value)}
            placeholder="e.g. 1"
            inputMode="numeric"
          />
        </Field>
        <Field label="Preferred Budget">
          <select
            className="input-luxe"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="" className="bg-ink-900">
              Any
            </option>
            <option className="bg-ink-900">Budget (₹2,000–4,000/night)</option>
            <option className="bg-ink-900">Comfort (₹4,000–8,000/night)</option>
            <option className="bg-ink-900">Premium (₹8,000–15,000/night)</option>
            <option className="bg-ink-900">Luxury (₹15,000+/night)</option>
          </select>
        </Field>
      </div>

      <Field label="Special Requirements">
        <textarea
          className="input-luxe min-h-[88px] resize-y"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Room preferences, early check-in, accessibility, etc."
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
              buildHotelWhatsAppMessage({
                name,
                mobile,
                destination,
                checkin,
                checkout,
                guests,
                rooms,
                budget,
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
        Availability and pricing will be confirmed by our team. This enquiry does not guarantee a reservation.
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
