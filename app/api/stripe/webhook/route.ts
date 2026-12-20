import { NextResponse, type NextRequest } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/server";
import { planByAmount } from "@/lib/plans";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Verified payment confirmation. A redirect back from Stripe is NEVER trusted;
 * plans and credits change only here, after the Stripe signature is verified.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const sig = req.headers.get("stripe-signature");
  if (!secret || !sig) return NextResponse.json({ error: "Webhook not configured." }, { status: 400 });
  const stripe = new Stripe("sk_not_needed_for_signature_verification");
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await req.text(), sig, secret); }
  catch { return NextResponse.json({ error: "Invalid signature." }, { status: 400 }); }

  const db = createAdminClient();
  if (event.type === "checkout.session.completed") {
    const s = event.data.object as Stripe.Checkout.Session;
    const userId = s.client_reference_id; const plan = planByAmount(s.amount_total ?? -1);
    if (s.payment_status === "paid" && userId && plan) {
      const { error } = await db.from("subscriptions").insert({ user_id: userId, plan: plan.id, amount_cents: s.amount_total, stripe_session_id: s.id });
      if (!error) { // unique session id => idempotent on Stripe retries
        const { data: p } = await db.from("profiles").select("credits").eq("id", userId).single();
        await db.from("profiles").update({ plan: plan.id, credits: (p?.credits ?? 0) + plan.credits, stripe_customer_id: typeof s.customer === "string" ? s.customer : null }).eq("id", userId);
        await db.from("usage_events").insert({ user_id: userId, kind: "purchase", credits: plan.credits, note: `${plan.name} plan` });
      }
    }
  } else if (event.type === "invoice.paid") { // monthly renewal: top up credits
    const inv = event.data.object as Stripe.Invoice;
    if (inv.billing_reason === "subscription_cycle" && typeof inv.customer === "string") {
      const { data: p } = await db.from("profiles").select("id, plan, credits").eq("stripe_customer_id", inv.customer).maybeSingle();
      const plan = planByAmount(inv.amount_paid);
      if (p && plan) { await db.from("profiles").update({ credits: p.credits + plan.credits }).eq("id", p.id); await db.from("usage_events").insert({ user_id: p.id, kind: "renewal", credits: plan.credits, note: `${plan.name} renewal` }); }
    }
  } else if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object as Stripe.Subscription;
    if (typeof sub.customer === "string") await db.from("profiles").update({ plan: "free" }).eq("stripe_customer_id", sub.customer);
  }
  return NextResponse.json({ received: true });
}
