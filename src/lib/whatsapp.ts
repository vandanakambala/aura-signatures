import { siteConfig, type EnquiryContext, tripTypes } from '@/config/site';

// Indian mobile validation: 10 digits starting 6–9, optional +91/0/91 prefix.
export function validateIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s-]/g, '');
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

export function formatDisplayDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(time: string): string {
  if (!time) return '';
  const [h, m] = time.split(':');
  const hh = Number(h);
  if (isNaN(hh)) return time;
  const ampm = hh >= 12 ? 'PM' : 'AM';
  const h12 = hh % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

type TripFormValues = {
  name: string;
  mobile: string;
  pickup: string;
  destination: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  vehicle: string;
  passengers: string;
  tripType: string;
  notes: string;
};

export function buildTripWhatsAppMessage(v: TripFormValues): string {
  const lines = [
    '*New Trip Enquiry — AURA SIGNATURES*',
    '',
    `Name: ${v.name}`,
    `Mobile: ${v.mobile}`,
    `Trip Type: ${v.tripType}`,
    `Pickup: ${v.pickup}`,
    `Destination: ${v.destination}`,
    `Pickup Date: ${formatDisplayDate(v.pickupDate)} ${formatTime(v.pickupTime)}`,
  ];
  if (v.tripType === 'Round Trip' && v.returnDate) {
    lines.push(`Return Date: ${formatDisplayDate(v.returnDate)}`);
  }
  if (v.vehicle) lines.push(`Vehicle: ${v.vehicle}`);
  if (v.passengers) lines.push(`Passengers: ${v.passengers}`);
  if (v.notes) lines.push(`Notes: ${v.notes}`);
  return lines.join('\n');
}

type HotelFormValues = {
  name: string;
  mobile: string;
  destination: string;
  checkin: string;
  checkout: string;
  guests: string;
  rooms: string;
  budget: string;
  notes: string;
};

export function buildHotelWhatsAppMessage(v: HotelFormValues): string {
  return [
    '*New Hotel Booking Enquiry — AURA SIGNATURES*',
    '',
    `Name: ${v.name}`,
    `Mobile: ${v.mobile}`,
    `Destination: ${v.destination}`,
    `Check-in: ${formatDisplayDate(v.checkin)}`,
    `Check-out: ${formatDisplayDate(v.checkout)}`,
    `Guests: ${v.guests}`,
    `Rooms: ${v.rooms}`,
    `Budget: ${v.budget}`,
    v.notes ? `Notes: ${v.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

type PackageFormValues = {
  name: string;
  mobile: string;
  package: string;
  travelDate: string;
  passengers: string;
  notes: string;
};

export function buildPackageWhatsAppMessage(v: PackageFormValues): string {
  return [
    '*New Tour Package Enquiry — AURA SIGNATURES*',
    '',
    `Name: ${v.name}`,
    `Mobile: ${v.mobile}`,
    `Package: ${v.package}`,
    `Preferred Travel Date: ${formatDisplayDate(v.travelDate)}`,
    v.passengers ? `Travellers: ${v.passengers}` : '',
    v.notes ? `Notes: ${v.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

type ContactFormValues = {
  name: string;
  mobile: string;
  enquiryType: string;
  message: string;
};

export function buildContactWhatsAppMessage(v: ContactFormValues): string {
  return [
    '*New Enquiry — AURA SIGNATURES*',
    '',
    `Name: ${v.name}`,
    `Mobile: ${v.mobile}`,
    `Type: ${v.enquiryType}`,
    `Message: ${v.message}`,
  ].join('\n');
}

export function openWhatsApp(message: string) {
  const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function defaultTripType(ctx?: EnquiryContext): string {
  if (ctx?.tripType && tripTypes.includes(ctx.tripType)) return ctx.tripType;
  return tripTypes[0];
}
