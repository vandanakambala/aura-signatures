import { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, MessageCircle } from 'lucide-react';
import { vehicles, tripTypes, siteConfig, type EnquiryContext } from '@/config/site';
import { buildTripWhatsAppMessage, openWhatsApp, validateIndianMobile } from '@/lib/whatsapp';
import { submitTripBooking } from '@/lib/submissions';

type Props = {
  context?: EnquiryContext;
  onSuccess?: () => void;
};

type Errors = Partial<Record<
  'name' | 'mobile' | 'pickup' | 'destination' | 'pickupDate' | 'pickupTime' | 'returnDate' | 'passengers',
  string
>>;

export function TripEnquiryForm({ context, onSuccess }: Props) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [vehicle, setVehicle] = useState(context?.vehicle ?? '');
  const [passengers, setPassengers] = useState('');
  const [tripType, setTripType] = useState(
    context?.tripType ?? (tripTypes[0] as string),
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [bookingReference, setBookingReference] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = 'Please enter your name.';
    if (!mobile.trim()) {
      e.mobile = 'Please enter your mobile number.';
    } else if (!validateIndianMobile(mobile)) {
      e.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!pickup.trim()) e.pickup = 'Please enter the pickup location.';
    if (!destination.trim()) e.destination = 'Please enter the destination.';
    if (!pickupDate) e.pickupDate = 'Choose a pickup date.';
    if (!pickupTime) e.pickupTime = 'Choose a pickup time.';
    if (tripType === 'Round Trip' && returnDate) {
      if (returnDate < pickupDate) e.returnDate = 'Return date cannot be before the pickup date.';
    }
    if (passengers && Number(passengers) < 1) e.passengers = 'Enter a valid number of passengers.';
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate();
    setErrors(e2);
    setSubmitError('');
    if (Object.keys(e2).length > 0) return;

    setSubmitting(true);
    const vehicleName = vehicle
      ? vehicles.find((v) => v.id === vehicle)?.name ?? vehicle
      : 'No preference';
    try {
      const result = await submitTripBooking({
        name,
        mobile,
        pickup,
        destination,
        pickupDate,
        pickupTime,
        returnDate: tripType === 'Round Trip' ? returnDate : '',
        vehicle: vehicleName,
        passengers,
        tripType,
        notes,
      });
      if (!result.bookingReference) throw new Error('Missing booking reference.');
      setBookingReference(result.bookingReference);
      setSubmitted(true);
      onSuccess?.();
    } catch (error) {
      console.error('booking submission failed', error);
      const message = error instanceof Error && error.message ? error.message : 'We could not save your booking. Please try again or use WhatsApp instead.';
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center px-2 py-6 text-center">
        <CheckCircle2 className="h-14 w-14 text-champagne-400" />
        <h4 className="mt-5 font-display text-2xl font-semibold text-white">
          Enquiry Submitted
        </h4>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
          Your request is saved as <strong className="text-champagne-200">{bookingReference}</strong>. Our team will contact you to confirm availability and final charges. This is not a confirmed vehicle booking yet.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setMobile('');
            setPickup('');
            setDestination('');
            setPickupDate('');
            setPickupTime('');
            setReturnDate('');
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
            placeholder="e.g. Arjun Reddy"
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

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Pickup Location" error={errors.pickup} required>
          <input
            className="input-luxe"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="e.g. Vijayawada Junction"
          />
        </Field>
        <Field label="Destination" error={errors.destination} required>
          <input
            className="input-luxe"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Tirupati"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Pickup Date" error={errors.pickupDate} required>
          <input
            type="date"
            min={today}
            className="input-luxe [color-scheme:dark]"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
          />
        </Field>
        <Field label="Pickup Time" error={errors.pickupTime} required>
          <input
            type="time"
            className="input-luxe [color-scheme:dark]"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          />
        </Field>
        <Field
          label="Return Date"
          error={errors.returnDate}
          hint={tripType === 'Round Trip' ? 'For round trips' : 'Optional'}
        >
          <input
            type="date"
            min={pickupDate || today}
            className="input-luxe [color-scheme:dark]"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            disabled={tripType !== 'Round Trip'}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Trip Type" required>
          <select
            className="input-luxe"
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
          >
            {tripTypes.map((t) => (
              <option key={t} value={t} className="bg-ink-900">
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Vehicle" error={errors.passengers ? undefined : undefined}>
          <select
            className="input-luxe"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
          >
            <option value="" className="bg-ink-900">
              No preference
            </option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id} className="bg-ink-900">
                {v.name} — {v.rate}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Passengers" error={errors.passengers}>
          <input
            type="number"
            min={1}
            max={20}
            className="input-luxe"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            placeholder="e.g. 4"
            inputMode="numeric"
          />
        </Field>
      </div>

      <Field label="Additional Requirements">
        <textarea
          className="input-luxe min-h-[88px] resize-y"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any special requests — child seat, stops, luggage, etc."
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
            const vehicleName = vehicle
              ? vehicles.find((v) => v.id === vehicle)?.name ?? vehicle
              : 'No preference';
            openWhatsApp(
              buildTripWhatsAppMessage({
                name,
                mobile,
                pickup,
                destination,
                pickupDate,
                pickupTime,
                returnDate: tripType === 'Round Trip' ? returnDate : '',
                vehicle: vehicleName,
                passengers,
                tripType,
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

      <p className={`flex items-start gap-2 text-xs leading-relaxed ${submitError ? 'text-red-300/90' : 'text-white/45'}`}>
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-300/70" />
        {submitError || `Submitting an enquiry does not confirm a booking. Our team will contact you on ${siteConfig.phoneDisplay} to confirm availability and final charges.`}
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="label-luxe">
        {label}
        {required && <span className="ml-1 text-champagne-400">*</span>}
        {hint && <span className="ml-2 normal-case tracking-normal text-white/35">({hint})</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-300/90">{error}</p>}
    </div>
  );
}
