/**
 * Plan feature helpers — reusable across every carrier and plan.
 *
 * A plan's features are stored in `Plan.featureList` (Json) as an ordered array
 * of { label, included }. The legacy `Plan.features` (string[]) is still read as
 * a fallback (all treated as included) so older rows keep rendering until they
 * are re-saved through the admin form.
 */

export interface PlanFeature {
  label: string;
  included: boolean;
}

/** Coerce arbitrary stored/input data into a clean PlanFeature[]. */
export function normalizeFeatureList(value: unknown): PlanFeature[] {
  if (!Array.isArray(value)) return [];
  const out: PlanFeature[] = [];
  for (const item of value) {
    if (item && typeof item === "object" && "label" in item) {
      const label = String((item as Record<string, unknown>).label ?? "").trim();
      if (!label) continue;
      out.push({ label, included: (item as Record<string, unknown>).included !== false });
    } else if (typeof item === "string") {
      const label = item.trim();
      if (label) out.push({ label, included: true });
    }
  }
  return out;
}

/**
 * Resolve the features to display for a plan: prefer the structured
 * `featureList`, fall back to legacy `features` (all included).
 */
export function resolvePlanFeatures(plan: {
  featureList?: unknown;
  features?: unknown;
}): PlanFeature[] {
  const structured = normalizeFeatureList(plan.featureList);
  if (structured.length > 0) return structured;
  return normalizeFeatureList(plan.features);
}
