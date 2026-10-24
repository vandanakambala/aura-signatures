import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};
const contacts = [
  { role: "Nandu", phone: "919494900314" },
  { role: "Vandana", phone: "919652990994" },
  { role: "Khagan", phone: "919000275984" },
] as const;
const enquiryTypes = new Set(["Car Rental", "Hotel Booking", "Tour Package", "Airport Transfer", "General Enquiry"]);
function reply(body: Record<string, unknown>, status = 200) { return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } }); }
function text(value: unknown, max: number) { return typeof value === "string" ? value.trim().slice(0, max) : ""; }
function phone(value: string) { return /^(\+91|91|0)?[6-9][0-9]{9}$/.test(value.replace(/[\s-]/g, "")); }
async function send(phoneNumber: string, message: string) {
  const token = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
  const id = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
  if (!token || !id) return { status: "not_configured", error_message: "WhatsApp provider credentials are not configured." };
  try {
    const result = await fetch(`https://graph.facebook.com/${Deno.env.get("WHATSAPP_API_VERSION") ?? "v20.0"}/${id}/messages`, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ messaging_product: "whatsapp", to: phoneNumber, type: "text", text: { body: message } }) });
    const data = await result.json().catch(() => ({}));
    if (!result.ok) return { status: "failed", error_message: typeof data?.error?.message === "string" ? data.error.message.slice(0, 500) : `WhatsApp provider returned ${result.status}.` };
    return { status: "sent", provider_message_id: data?.messages?.[0]?.id ?? null };
  } catch { return { status: "failed", error_message: "WhatsApp provider request failed." }; }
}
Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  if (request.method !== "POST") return reply({ error: "Method not allowed." }, 405);
  try {
    const input = await request.json();
    const enquiryType = text(input.enquiryType, 40);
    const name = text(input.name, 120);
    const mobile = text(input.mobile, 30);
    const message = text(input.message, 2000);
    const details = input.details && typeof input.details === "object" && !Array.isArray(input.details) ? input.details : { message };
    if (!enquiryTypes.has(enquiryType) || name.length < 2 || !phone(mobile)) return reply({ error: "Please check your enquiry details and try again." }, 400);
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: enquiry, error } = await supabase.from("enquiries").insert({ enquiry_type: enquiryType, customer_name: name, customer_phone: mobile.replace(/[\s-]/g, ""), details }).select("id").maybeSingle();
    if (error || !enquiry) { console.error("enquiry insert failed", error); return reply({ error: "We could not save your enquiry. Please try again." }, 500); }
    const detailsText = Object.entries(details).map(([key, value]) => `${key}: ${String(value)}`).join("\n");
    const results = await Promise.all(contacts.map(async (contact) => ({ contact, result: await send(contact.phone, `*New AURA SIGNATURES Enquiry*\nType: ${enquiryType}\nName: ${name}\nPhone: ${mobile}\n${detailsText}`) })));
    await Promise.all(results.map(({ contact, result }) => supabase.from("notification_deliveries").insert({ enquiry_id: enquiry.id, recipient_role: contact.role, recipient_phone: contact.phone, status: result.status, provider_message_id: result.provider_message_id ?? null, error_message: result.error_message ?? null, delivered_at: result.status === "sent" ? new Date().toISOString() : null })));
    return reply({ saved: true, notifications: results.map(({ contact, result }) => ({ recipient: contact.role, status: result.status })) }, 201);
  } catch (error) { console.error("submit enquiry failed", error); return reply({ error: "We could not process your enquiry. Please try again." }, 500); }
});
