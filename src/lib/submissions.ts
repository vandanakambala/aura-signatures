const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://kmvolujayybggnlzpskr.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imttdm9sdWpheXliZ2dubHpwc2tyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4MzM1NTMsImV4cCI6MjEwODQwOTU1M30.QD_S4sVUNQvVW5knH2F5OBzzq9b2sNvg4O6Q1E7qkmA';

export type TripBookingInput = {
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

export type EnquiryInput = {
  enquiryType: string;
  name: string;
  mobile: string;
  details: Record<string, string>;
};

type NotificationResult = { recipient: string; status: string };

async function invoke<T>(functionName: string, body: unknown): Promise<T> {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/${functionName}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      apikey: SUPABASE_ANON_KEY,
    },
    body: JSON.stringify(body),
  });

  const text = await response.text();
  let data: unknown;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new Error('The server returned an unexpected response. Please try again.');
  }

  if (!response.ok) {
    const message = typeof data === 'object' && data !== null && 'error' in data && typeof (data as Record<string, unknown>).error === 'string'
      ? (data as Record<string, string>).error
      : 'We could not save your request. Please try again.';
    throw new Error(message);
  }

  if (!data || typeof data !== 'object') {
    throw new Error('We could not confirm your request. Please try again.');
  }

  return data as T;
}

export function submitTripBooking(input: TripBookingInput) {
  return invoke<{ bookingReference: string; notifications: NotificationResult[] }>('create-booking', input);
}

export function submitGeneralEnquiry(input: EnquiryInput) {
  return invoke<{ saved: boolean; notifications: NotificationResult[] }>('submit-enquiry', input);
}
