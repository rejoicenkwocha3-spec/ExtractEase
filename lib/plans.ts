// Single source of truth for plans, credits and checkout links.
export type PlanId = "free" | "starter" | "growth" | "scale";
export interface Plan {
  id: PlanId; name: string; price: number; credits: number; blurb: string; features: string[];
  link?: string; popular?: boolean;
}
export const PLANS: Plan[] = [
  { id: "free", name: "Trial", price: 0, credits: 50, blurb: "50 credits to start, no card required.",
    features: ["Document data extraction", "Custom extraction schemas", "JSON & CSV export", "Review & correction tools"] },
  { id: "starter", name: "Starter", price: 47, credits: 500, blurb: "For solo operators and small teams moving off manual data entry.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
    features: ["500 credits / month", "Everything in Trial", "Usage dashboard & credit ledger", "Email support"] },
  { id: "growth", name: "Growth", price: 57, credits: 1500, popular: true, blurb: "For teams processing documents every day.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH,
    features: ["1,500 credits / month", "Everything in Starter", "3x the monthly credits of Starter", "Email support"] },
  { id: "scale", name: "Scale", price: 97, credits: 5000, blurb: "For high-volume operations that need headroom and faster support.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE,
    features: ["5,000 credits / month", "Everything in Growth", "Built for high-volume document runs", "Email support"] },
];
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const CREDITS_PER_EXTRACTION = 1;

/** Build a Stripe Payment Link URL tagged with the user, so the webhook can credit the right account. */
export function checkoutUrl(plan: Plan, userId: string, email?: string | null) {
  if (!plan.link) return "#";
  const u = new URL(plan.link);
  u.searchParams.set("client_reference_id", userId);
  if (email) u.searchParams.set("prefilled_email", email);
  return u.toString();
}
// Map Payment Link IDs -> plan, used by the webhook. Resolved by amount as a fallback.
export const planByAmount = (cents: number) => PLANS.find((p) => p.price * 100 === cents);
