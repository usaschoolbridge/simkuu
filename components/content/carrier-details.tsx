import Link from "next/link";
import type { PublicPlan } from "@/lib/plans-public";
import type { CarrierContent } from "@/lib/carrier-content";
import { Prose, FaqList } from "@/components/content/prose";
import { PlanTable } from "@/components/content/plan-table";
import { JsonLd, breadcrumbSchema, faqSchema, plansProductSchema } from "@/components/seo/json-ld";
import { CARRIER_LABELS } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

/** Server-rendered guide, plan table, FAQ and schema for a carrier page. */
export function CarrierDetails({ content, plans }: { content: CarrierContent; plans: PublicPlan[] }) {
  const label = content.carrierId === "MVNO" ? "MVNO (T-Mobile network)" : CARRIER_LABELS[content.carrierId];
  const product = plansProductSchema({
    name: `${siteConfig.name} ${content.name} USA eSIM`,
    description: `USA eSIM with a real US number on the ${label} network. Unlimited US calls and texts, monthly data, no contract.`,
    url: content.path,
    plans: plans.map((p) => ({
      id: p.id, name: p.name, price: Number(p.price), dataAmount: p.data,
      carrierName: CARRIER_LABELS[p.carrierId] ?? p.carrierId, inStock: p.inStock,
    })),
  });
  const schemas: Record<string, unknown>[] = [
    breadcrumbSchema([
      { name: "Home", href: "/" },
      { name: "Plans", href: "/plans" },
      { name: `${content.name} eSIM`, href: content.path },
    ]),
    faqSchema(content.faqs),
  ];
  if (product) schemas.push(product);

  return (
    <section className="py-20 bg-white border-t border-black/[0.06]">
      <JsonLd data={schemas} />
      <div className="container-xl">
        <div className="max-w-3xl mx-auto">
          {plans.length > 0 && (
            <div className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-black mb-4">{content.name} eSIM plans and prices</h2>
              <PlanTable plans={plans} showCarrier={false} caption="Prices in USD per month. Stock updates every few minutes." />
            </div>
          )}
          <div className="rounded-2xl bg-[#FAFAFA] border border-black/[0.06] p-6 mb-4">
            <h2 className="font-display text-xl font-bold text-black mb-3">Who the {content.name} eSIM is best for</h2>
            <ul className="list-disc pl-6 space-y-2 text-black/70 leading-relaxed">
              {content.bestFor.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
          <Prose blocks={content.body} />
          <p className="text-black/70 leading-relaxed mb-5">
            Check signal for your addresses on the{" "}
            <a href={content.coverageMapUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">official coverage map</a>,
            see our <Link href="/coverage" className="text-blue-600 underline">coverage overview</Link>, or read the{" "}
            <Link href="/kb/check-device-compatibility" className="text-blue-600 underline">device compatibility guide</Link>.
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">{content.name} eSIM FAQ</h2>
          <FaqList faqs={content.faqs} />
        </div>
      </div>
    </section>
  );
}
