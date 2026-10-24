import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const managementContacts = [
  { role: "Nandu", phone: "919494900314" },
  { role: "Vandana", phone: "919652990994" },
  { role: "Khagan", phone: "919000275984" },
] as const;

const tripTypes = new Set(["One Way", "Round Trip", "Local", "Airport Transfer"]);

function response(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validIndianPhone(value: string): boolean {
  return /^(\+91|91|0)?[6-9][0-9]{9}$/.test(value.replace(/[\s-]/g, ""));
}

function normalisePhone(value: string): string {
  const cleaned = value.replace(/[^0-9]/g, "");
  return cleaned.length === 10 ? `91${cleaned}` : cleaned.startsWith("0") ? `91${cleaned.slice(1)}` : cleaned;
}

async function sendWhatsApp(phone: string, message: string): Promise<{ status: "sent" | "failed" | "not_configured"; providerMessageId?: string; errorMessage?: string }> {
  const token = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
  const phoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
  if (!token || !phoneNumberId) return { status: "not_configured", errorMessage: "WhatsApp provider credentials are not configured." };

  try {
    const version = Deno.env.get("WHATSAPP_API_VERSION") ?? "v20.0";
    const result = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to: phone, type: "text", text: { body: message } }),
    });
    const payload = await result.json().catch(() => ({}));
    if (!result.ok) return { status: "failed", errorMessage: typeof payload?.error?.message === "string" ? payload.error.message.slice(0, 500) : `WhatsApp provider returned ${result.status}.` };
    return { status: "sent", providerMessageId: typeof payload?.messages?.[0]?.id === "string" ? payload.messages[0].id : undefined };
  } catch {
    return { status: "failed", errorMessage: "WhatsApp provider request failed." };
  }
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  if (request.method !== "POST") return response({ error: "Method not allowed." }, 405);

  try {
    const input = await request.json();
    const customerName = cleanText(input.name, 120);
    const customerPhone = cleanText(input.mobile, 30);
    const pickup = cleanText(input.pickup, 240);
    const destination = cleanText(input.destination, 240);
    const pickupDate = cleanText(input.pickupDate, 10);
    const pickupTime = cleanText(input.pickupTime, 5);
    const returnDate = cleanText(input.returnDate, 10) || null;
    const vehicle = cleanText(input.vehicle, 120) || "No preference";
    const tripType = cleanText(input.tripType, 40);
    const notes = cleanText(input.notes, 2000) || null;
    const passengers = input.passengers ? Number(input.passengers) : null;

    if (customerName.length < 2 || !validIndianPhone(customerPhone) || pickup.length < 2 || destination.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(pickupDate) || !/^\d{2}:\d{2}$/.test(pickupTime) || !tripTypes.has(tripType) || (passengers !== null && (!Number.isInteger(passengers) || passengers < 1 || passengers > 20))) {
      return response({ error: "Please check the required booking details and try again." }, 400);
    }
    if (tripType === "Round Trip" && (!returnDate || returnDate < pickupDate)) return response({ error: "Please choose a valid return date." }, 400);

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const pickupAt = `${pickupDate}T${pickupTime}:00+05:30`;
    const { data: booking, error: bookingError } = await supabase.from("bookings").insert({
      customer_name: customerName,
      customer_phone: customerPhone.replace(/[\s-]/g, ""),
      pickup_location: pickup,
      destination,
      pickup_at: pickupAt,
      return_date: returnDate,
      vehicle,
      trip_type: tripType,
      passengers,
      special_requirements: notes,
    }).select("id, booking_reference, customer_name, customer_phone, pickup_location, destination, pickup_at, vehicle, trip_type").maybeSingle();

    if (bookingError || !booking) {
      console.error("booking insert failed", bookingError);
      return response({ error: "We could not save your booking. Please try again." }, 500);
    }

    const pickupLabel = `${booking.pickup_location} to ${booking.destination}`;
    const details = `Booking ID: ${booking.booking_reference}\nCustomer: ${booking.customer_name}\nPhone: ${booking.customer_phone}\nTrip: ${pickupLabel}\nDate/Time: ${booking.pickup_at}\nVehicle: ${booking.vehicle}\nTrip type: ${booking.trip_type}`;
    const customerMessage = `Thank you for your AURA SIGNATURES enquiry.\nBooking reference: ${booking.booking_reference}\n${pickupLabel}\nDate/time: ${booking.pickup_at}\nVehicle: ${booking.vehicle}\nOur team will contact you to confirm availability. This is not a confirmed vehicle booking yet.`;
    const notificationResults = await Promise.all([
      ...managementContacts.map(async (contact) => ({ contact, result: await sendWhatsApp(contact.phone, `*New AURA SIGNATURES Booking*\n${details}`) })),
      { contact: { role: "Customer", phone: normalisePhone(booking.customer_phone) }, result: await sendWhatsApp(normalisePhone(booking.customer_phone), customerMessage) },
    ]);

    await Promise.all(notificationResults.map(({ contact, result }) => supabase.from("notification_deliveries").insert({
      booking_id: booking.id,
      recipient_role: contact.role,
      recipient_phone: contact.phone,
      status: result.status,
      provider_message_id: result.providerMessageId ?? null,
      error_message: result.errorMessage ?? null,
      delivered_at: result.status === "sent" ? new Date().toISOString() : null,
    })));

    return response({
      bookingReference: booking.booking_reference,
      notifications: notificationResults.map(({ contact, result }) => ({ recipient: contact.role, status: result.status })),
    }, 201);
  } catch (error) {
    console.error("create booking failed", error);
    return response({ error: "We could not process your booking. Please try again." }, 500);
  }
});
