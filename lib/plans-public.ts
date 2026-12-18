import type { PlanInterval } from "@/types";
import { db } from "@/lib/db";

/**
 * Server-side copy of the /api/plans query, so pages can render real prices in
 * the HTML (for Google and AI crawlers) instead of a "Loading plans…" spinner.
 * The shape matches the JSON from /api/plans (Decimals become strings).
 * Returns [] when the database is unavailable; client components then fall back
 * to fetching /api/plans in the browser as before.
 */
export type PublicPlan = {
  id: string;
  name: string;
  carrierId: string;
  carrier: { id: string; name: string; slug: string; color: string; coverage: string; network: string };
  tier: string;
  interval: PlanInterval;
  price: string;
  originalPrice: string | null;
  data: string;
  calls: string;
  sms: string;
  hotspot: boolean;
  fiveG: boolean;
  voip: boolean;
  international: boolean;
  features: string[];
  featureList: unknown;
  badge: string | null;
  sortOrder: number;
  inventoryCount: number;
  inStock: boolean;
  carrierOutOfStock: boolean;
};

export async function getPublicPlans(): Promise<PublicPlan[]> {
  if (!db) return [];
  try {
    const [plans, carrierStatusRow] = await Promise.all([
      db.plan.findMany({
        where: { isActive: true },
        include: {
          carrier: true,
          _count: { select: { inventory: { where: { status: "AVAILABLE" } } } },
        },
        orderBy: { sortOrder: "asc" },
      }),
      db.siteSettings.findUnique({ where: { key: "carrier_out_of_stock" } }),
    ]);
    const carrierOutOfStock: Record<string, boolean> =
      (carrierStatusRow?.value as Record<string, boolean>) ?? {};
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const withStock = plans.map((p: any) => {
      const carrierBlocked = carrierOutOfStock[p.carrierId] === true;
      // Never expose Stripe ids in page HTML.
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { stripePriceId, _count, ...rest } = p;
      return {
        ...rest,
        inventoryCount: _count.inventory,
        inStock: _count.inventory > 0 && !carrierBlocked,
        carrierOutOfStock: carrierBlocked,
      };
    });
    return JSON.parse(JSON.stringify(withStock)) as PublicPlan[];
  } catch (err) {
    console.error("[plans-public]", err);
    return [];
  }
}

export const CARRIER_LABELS: Record<string, string> = {
  TMOBILE: "T-Mobile",
  VERIZON: "Verizon",
  ATT: "AT&T",
  MVNO: "MVNO",
};

/** Lowest monthly price per carrier id, e.g. { TMOBILE: 25, ATT: 14.99 }. */
export function startingPrices(plans: PublicPlan[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const p of plans) {
    const price = Number(p.price);
    if (!(p.carrierId in out) || price < out[p.carrierId]) out[p.carrierId] = price;
  }
  return out;
}

export function formatUsd(n: number) {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}
