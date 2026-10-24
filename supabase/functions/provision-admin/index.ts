import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

function response(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  if (req.method !== "POST") return response({ error: "Method not allowed." }, 405);

  try {
    const { email, password, setupKey } = await req.json();

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return response({ error: "A valid email address is required." }, 400);
    }
    if (!password || typeof password !== "string" || password.length < 8) {
      return response({ error: "Password must be at least 8 characters." }, 400);
    }

    // Require the setup key if it's configured; allow first bootstrap if not
    const expectedKey = Deno.env.get("ADMIN_SETUP_KEY");
    if (expectedKey) {
      if (setupKey !== expectedKey) {
        return response({ error: "Invalid setup key." }, 403);
      }
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );

    // Security: refuse to run if any admin already exists
    const { data: existing } = await supabase.auth.admin.listUsers();
    const adminCount = (existing?.users ?? []).filter((u) => (u.app_metadata?.role ?? "") === "admin").length;
    if (adminCount > 0) {
      return response({ error: "An admin account already exists. Additional admins must be created from the Supabase dashboard." }, 409);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      app_metadata: { role: "admin" },
    });

    if (error) {
      console.error("admin provisioning failed", error);
      return response({ error: "Could not create the admin account. " + error.message }, 500);
    }

    return response({ success: true, email: data.user?.email ?? email }, 201);
  } catch (error) {
    console.error("provision-admin failed", error);
    return response({ error: "Could not process the request." }, 500);
  }
});
