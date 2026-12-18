import Link from "next/link";
import type { PublicPlan } from "@/lib/plans-public";
import { CARRIER_LABELS, formatUsd } from "@/lib/plans-public";

/**
 * Plain, server-rendered plan comparison table. It puts real prices and data
 * allowances in the HTML so search engines and AI assistants can quote them.
 */
export function PlanTable({ plans, showCarrier = true, caption }: {
  plans: PublicPlan[];
  showCarrier?: boolean;
  caption?: string;
}) {
  if (plans.length === 0) return null;
  return (
    <div className="overflow-x-auto rounded-2xl border border-black/[0.06] bg-white">
      <table className="w-full text-sm text-left">
        {caption ? <caption className="text-left px-5 pt-4 pb-2 text-black/50">{caption}</caption> : null}
        <thead className="bg-[#FAFAFA] text-black/50">
          <tr>
            <th scope="col" className="px-5 py-3 font-semibold">Plan</th>
            {showCarrier ? <th scope="col" className="px-5 py-3 font-semibold">Network</th> : null}
            <th scope="col" className="px-5 py-3 font-semibold">Data</th>
            <th scope="col" className="px-5 py-3 font-semibold">Calls &amp; texts (USA)</th>
            <th scope="col" className="px-5 py-3 font-semibold">Price</th>
            <th scope="col" className="px-5 py-3 font-semibold"><span className="sr-only">Buy</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/[0.05]">
          {plans.map((p) => {
            const price = Number(p.price);
            const original = p.originalPrice != null ? Number(p.originalPrice) : 0;
            return (
              <tr key={p.id}>
                <th scope="row" className="px-5 py-3 font-semibold text-black">{p.name}</th>
                {showCarrier ? <td className="px-5 py-3 text-black/70">{CARRIER_LABELS[p.carrierId] ?? p.carrier?.name}</td> : null}
                <td className="px-5 py-3 text-black/70">{p.data}</td>
                <td className="px-5 py-3 text-black/70">{p.calls} calls · {p.sms} texts</td>
                <td className="px-5 py-3 text-black whitespace-nowrap">
                  <strong>{formatUsd(price)}</strong>
                  <span className="text-black/40">/{p.interval === "monthly" ? "mo" : p.interval}</span>
                  {original > price ? <span className="ml-2 text-black/35 line-through">{formatUsd(original)}</span> : null}
                </td>
                <td className="px-5 py-3 text-right whitespace-nowrap">
                  {p.inStock ? (
                    <Link href={`/checkout?planId=${encodeURIComponent(p.id)}`} className="text-blue-600 font-semibold hover:underline">Buy</Link>
                  ) : (
                    <span className="text-black/35">Sold out</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
