import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("APP_ORIGIN") || "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const supabaseUrl = Deno.env.get("PROJECT_URL") || "";
const anonKey = Deno.env.get("PROJECT_ANON_KEY") || "";
const serviceKey = Deno.env.get("SERVICE_ROLE_KEY") || "";
if (!supabaseUrl || !anonKey || !serviceKey) throw new Error("Missing PROJECT_URL, PROJECT_ANON_KEY, or SERVICE_ROLE_KEY secret.");
const admin = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function authenticatedUser(req: Request) {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return { user: null, error: "Authorization header is missing." };
  const client = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.getUser();
  return error
    ? { user: null, error: error.message }
    : { user: data.user, error: null };
}

function cleanQuote(input: Record<string, unknown>) {
  const company = input.company && typeof input.company === "object"
    ? input.company as Record<string, unknown>
    : {};
  const items = Array.isArray(input.items) ? input.items.slice(0, 100).map((item) => {
    const row = item && typeof item === "object" ? item as Record<string, unknown> : {};
    return {
      description: String(row.description || "").slice(0, 500),
      quantity: Math.max(0, Number(row.quantity) || 0),
      price: Math.max(0, Number(row.price) || 0),
    };
  }) : [];
  return {
    quoteNumber: String(input.quoteNumber || "").slice(0, 80),
    quoteDate: String(input.quoteDate || "").slice(0, 30),
    validUntil: String(input.validUntil || "").slice(0, 30),
    currency: String(input.currency || "EUR").slice(0, 3),
    customerName: String(input.customerName || "").slice(0, 160),
    customerEmail: String(input.customerEmail || "").slice(0, 254),
    customerPhone: String(input.customerPhone || "").slice(0, 80),
    items,
    total: Number(input.total) || 0,
    totals: input.totals && typeof input.totals === "object" ? input.totals : null,
    status: String(input.status || "draft").slice(0, 30),
    paymentTerms: String(input.paymentTerms || "").slice(0, 3000),
    quoteNotes: String(input.quoteNotes || "").slice(0, 5000),
    company: {
      name: String(company.name || "").slice(0, 160),
      email: String(company.email || "").slice(0, 254),
      phone: String(company.phone || "").slice(0, 80),
      address: String(company.address || "").slice(0, 500),
      registrationNumber: String(company.registrationNumber || "").slice(0, 100),
      vatNumber: String(company.vatNumber || "").slice(0, 100),
      color: /^#[0-9a-f]{6}$/i.test(String(company.color || "")) ? company.color : "#7667f5",
    },
  };
}

function describeError(error: unknown) {
  if (error instanceof Error) {
    return { message: error.message, name: error.name };
  }
  if (error && typeof error === "object") {
    const value = error as Record<string, unknown>;
    return {
      message: String(value.message || "Database or server operation failed."),
      code: value.code ? String(value.code) : undefined,
      details: value.details ? String(value.details) : undefined,
      hint: value.hint ? String(value.hint) : undefined,
    };
  }
  return { message: String(error || "Unknown server error.") };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const body = await req.json();
    const action = String(body.action || "");

    if (action === "get") {
      const token = String(body.token || "");
      if (!/^[a-f0-9]{64}$/.test(token)) return json({ error: "Invalid or expired link." }, 404);
      const { data, error } = await admin.from("quotekit_public_shares")
        .select("quote_data,expires_at,revoked_at")
        .eq("token", token).maybeSingle();
      if (error || !data || data.revoked_at || new Date(data.expires_at).getTime() <= Date.now()) {
        return json({ error: "This quotation link is unavailable or has expired." }, 404);
      }
      return json({ quote: data.quote_data, expiresAt: data.expires_at });
    }

    const auth = await authenticatedUser(req);
    const user = auth.user;
    if (!user) return json({
      error: "QuoteKit could not verify your login session.",
      details: auth.error || "No authenticated user was returned. Sign out and sign in again."
    }, 401);

    if (action === "create") {
      const quoteId = String(body.quoteId || "");
      if (!quoteId || quoteId.length > 100) return json({ error: "Invalid quote." }, 400);
      const quote = cleanQuote(body.quote && typeof body.quote === "object" ? body.quote : {});
      const tokenBytes = crypto.getRandomValues(new Uint8Array(32));
      const token = Array.from(tokenBytes, (b) => b.toString(16).padStart(2, "0")).join("");
      const { error } = await admin.from("quotekit_public_shares").insert({
        token, user_id: user.id, quote_id: quoteId, quote_data: quote,
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
      if (error) throw error;
      return json({ token, expiresInDays: 30 });
    }

    if (action === "revoke") {
      const token = String(body.token || "");
      const { error } = await admin.from("quotekit_public_shares")
        .update({ revoked_at: new Date().toISOString() })
        .eq("token", token).eq("user_id", user.id).is("revoked_at", null);
      if (error) throw error;
      return json({ revoked: true });
    }

    if (action === "send") {
      const token = String(body.token || "");
      const recipient = String(body.recipient || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) return json({ error: "Enter a valid customer email." }, 400);
      const apiKey = Deno.env.get("RESEND_API_KEY");
      const from = Deno.env.get("RESEND_FROM_EMAIL");
      const appUrl = Deno.env.get("APP_BASE_URL");
      if (!apiKey || !from || !appUrl) return json({ error: "Email delivery is not configured yet. Add the Resend secrets to the Edge Function." }, 503);
      const { data: share, error: shareError } = await admin.from("quotekit_public_shares")
        .select("quote_data,expires_at,revoked_at").eq("token", token).eq("user_id", user.id).maybeSingle();
      if (shareError || !share || share.revoked_at || new Date(share.expires_at).getTime() <= Date.now()) {
        return json({ error: "Create a new share link before sending this quotation." }, 404);
      }
      const q = share.quote_data as Record<string, unknown>;
      const company = (q.company || {}) as Record<string, unknown>;
      const link = appUrl.replace(/\/$/, "") + "/share.html?token=" + encodeURIComponent(token);
      const amount = new Intl.NumberFormat("en", { style: "currency", currency: String(q.currency || "EUR") }).format(Number(q.total) || 0);
      const sender = String(company.name || "QuoteKit");
      const customer = String(q.customerName || "there");
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          from, to: [recipient],
          subject: "Quotation " + String(q.quoteNumber || "") + " from " + sender,
          html: "<p>Hello " + customer.replace(/[&<>"]/g, "") + ",</p><p>Please review your quotation using the secure link below:</p><p><a href=\"" + link + "\">View quotation</a></p><p>Total: " + amount + "</p><p>Kind regards,<br>" + sender.replace(/[&<>"]/g, "") + "</p>",
        }),
      });
      const mail = await result.json();
      if (!result.ok) return json({ error: "Email provider rejected the message.", details: mail.message || null }, 502);
      return json({ sent: true, id: mail.id });
    }

    return json({ error: "Unknown action." }, 400);
  } catch (error) {
    console.error("QuoteKit share function:", error);
    const diagnostic = describeError(error);
    return json({
      error: "The request could not be completed.",
      details: diagnostic.message,
      code: diagnostic.code || null,
      hint: diagnostic.hint || null,
    }, 500);
  }
});
