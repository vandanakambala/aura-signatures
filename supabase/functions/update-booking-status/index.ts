import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const allowedStatuses = new Set(["New", "Pending", "Confirmed", "Completed", "Cancelled"]);

function response(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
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
    const bookingId = typeof input.bookingId === "string" ? input.bookingId : "";
    const newStatus = typeof input.status === "string" ? input.status : "";

    if (!bookingId || !allowedStatuses.has(newStatus)) {
      return response({ error: "A valid booking ID and status are required." }, 400);
    }

    // The admin's Supabase access token is forwarded via the Authorization header.
    // We create a client with the user's token so RLS enforces admin-only access.
    const authHeader = request.headers.get("Authorization") ?? "";
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } },
    );

    // Verify the caller is an admin via JWT app_metadata
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user || (user.app_metadata?.role ?? "") !== "admin") {
      return response({ error: "Admin access required." }, 403);
    }

    // Fetch the current booking (RLS allows only admins to read it)
    const { data: booking, error: fetchError } = await supabase
      .from("bookings")
      .select("id, booking_reference, customer_name, customer_phone, pickup_location, destination, pickup_at, vehicle, trip_type, status")
      .eq("id", bookingId)
      .maybeSingle();

    if (fetchError || !booking) {
      console.error("booking fetch failed", fetchError);
      return response({ error: "Booking not found." }, 404);
    }

    const previousStatus = booking.status;

    // Update the booking status (RLS allows only admins to update)
    const { error: updateError } = await supabase
      .from("bookings")
      .update({ status: newStatus })
      .eq("id", bookingId);

    if (updateError) {
      console.error("booking status update failed", updateError);
      return response({ error: "Could not update the booking status." }, 500);
    }

    // Send WhatsApp notification to the customer on Confirm or Reject (Cancelled)
    let notification: { status: string; errorMessage?: string } | null = null;

    if (newStatus === "Confirmed") {
      const message = `*AURA SIGNATURES — Booking Confirmed*\n\nDear ${booking.customer_name}, your booking is now confirmed.\n\nReference: ${booking.booking_reference}\nJourney: ${booking.pickup_location} to ${booking.destination}\nDate/Time: ${booking.pickup_at}\nVehicle: ${booking.vehicle}\nTrip type: ${booking.trip_type}\n\nOur team will contact you shortly with driver and pickup details. Thank you for choosing AURA SIGNATURES.`;
      const result = await sendWhatsApp(normalisePhone(booking.customer_phone), message);
      notification = { status: result.status, errorMessage: result.errorMessage };

      const serviceRole = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
      await serviceRole.from("notification_deliveries").insert({
        booking_id: booking.id,
        recipient_role: "Customer",
        recipient_phone: normalisePhone(booking.customer_phone),
        status: result.status,
        provider_message_id: result.providerMessageId ?? null,
        error_message: result.errorMessage ?? null,
        delivered_at: result.status === "sent" ? new Date().toISOString() : null,
      });
    } else if (newStatus === "Cancelled") {
      const message = `*AURA SIGNATURES — Booking Update*\n\nDear ${booking.customer_name}, we regret that your booking (Reference: ${booking.booking_reference}) for ${booking.pickup_location} to ${booking.destination} could not be confirmed at this time.\n\nPlease call us at +91 94949 00314 or reply here for alternative arrangements. We apologise for the inconvenience.`;
      const result = await sendWhatsApp(normalisePhone(booking.customer_phone), message);
      notification = { status: result.status, errorMessage: result.errorMessage };

      const serviceRole = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
      await serviceRole.from("notification_deliveries").insert({
        booking_id: booking.id,
        recipient_role: "Customer",
        recipient_phone: normalisePhone(booking.customer_phone),
        status: result.status,
        provider_message_id: result.providerMessageId ?? null,
        error_message: result.errorMessage ?? null,
        delivered_at: result.status === "sent" ? new Date().toISOString() : null,
      });
    }

    return response({
      bookingReference: booking.booking_reference,
      previousStatus,
      newStatus,
      customerNotified: notification ? notification.status : "not_required",
      notificationError: notification?.errorMessage ?? null,
    }, 200);
  } catch (error) {
    console.error("update-booking-status failed", error);
    return response({ error: "Could not process the status update." }, 500);
  }
});
