import type { Metadata } from "next";
import { PlansHero } from "@/components/sections/plans/plans-hero";
import { PlansGrid } from "@/components/sections/plans/plans-grid";
import { FaqList } from "@/components/content/prose";
import Link from "next/link";
import { JsonLd, faqSchema, breadcrumbSchema, plansProductSchema } from "@/components/seo/json-ld";
import { PlanTable } from "@/components/content/plan-table";
import { getPublicPlans, CARRIER_LABELS, formatUsd } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

// Re-render at most every 5 minutes so plans and prices are in the HTML.
export const revalidate = 300;

const PLANS_TITLE = "USA eSIM Plans — T-Mobile, Verizon, AT&T & MVNO";

export async function generateMetadata(): Promise<Metadata> {
  const plans = await getPublicPlans();
  const low = plans.length ? Math.min(...plans.map((p) => Number(p.price))) : null;
  const from = low != null ? ` from ${formatUsd(low)}/mo` : "";
  const description = `Compare every USA eSIM plan${from} on T-Mobile, Verizon, AT&T and MVNO. Real US number, unlimited US calls and texts, no contract. Live in 5 minutes or it's free.`;
  const tag = low != null ? `&tag=${encodeURIComponent(`From ${formatUsd(low)}/mo`)}` : "";
  const image = `${siteConfig.url}/og?title=USA+eSIM+Plans&sub=T-Mobile+%C2%B7+Verizon+%C2%B7+AT%26T+%C2%B7+MVNO${tag}`;
  return {
    title: "eSIM Plans — T-Mobile, Verizon, AT&T & MVNO",
    description,
    alternates: { canonical: `${siteConfig.url}/plans` },
    openGraph: { title: PLANS_TITLE, description, url: `${siteConfig.url}/plans`, siteName: siteConfig.name, images: [{ url: image, width: 1200, height: 630 }], type: "website" },
    twitter: { card: "summary_large_image", title: PLANS_TITLE, description, images: [image], site: "@simkuu" },
  };
}

const PLANS_FAQS = [
  { question: "What eSIM plans does Simkuu offer?", answer: "We offer USA eSIM plans on four options: T-Mobile, Verizon, AT&T and an MVNO that runs on T-Mobile's network. Every plan includes a real US phone number with unlimited calls and texts inside the USA. Data allowances range from small starter plans to unlimited, as shown in the plan table." },
  { question: "How do I choose between T-Mobile, Verizon and AT&T?", answer: "Pick the network with the best signal where you will live, work or travel. T-Mobile often has strong 5G capacity in cities, Verizon is known for broad coverage including many rural areas, and AT&T has a large nationwide 5G network. The MVNO option uses T-Mobile towers at a lower price. Check the coverage page or message us for a recommendation." },
  { question: "Can I switch plans after purchase?", answer: "Yes. Contact support to change your plan or carrier. Because each eSIM is tied to one network, switching carriers means a new eSIM QR code." },
  { question: "Do plans include mobile hotspot?", answer: "Hotspot support depends on the plan. Each plan card lists whether hotspot is included." },
  { question: "Do all plans include unlimited data?", answer: "No. Each plan has the monthly data allowance shown on its card, from 1 GB up to unlimited. Calls and texts inside the USA are unlimited on every plan." },
];

export default async function PlansPage() {
  const plans = await getPublicPlans();
  const sorted = [...plans].sort((a, b) => Number(a.price) - Number(b.price));
  const product = plansProductSchema({
    name: `${siteConfig.name} USA eSIM`,
    description: "USA eSIM plans with a real US number on T-Mobile, Verizon, AT&T or an MVNO. Unlimited US calls and texts, monthly data, no contract.",
    url: "/plans",
    plans: plans.map((p) => ({ id: p.id, name: p.name, price: Number(p.price), dataAmount: p.data, carrierName: CARRIER_LABELS[p.carrierId] ?? p.carrierId, inStock: p.inStock })),
  });
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Plans", href: "/plans" }])} />
      <JsonLd data={faqSchema(PLANS_FAQS)} />
      {product ? <JsonLd data={product} /> : null}
      <PlansHero />
      <PlansGrid initialPlans={plans} />
      <section className="pb-20">
        <div className="container-xl max-w-4xl">
          {sorted.length > 0 && (
            <>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-black mb-4">Compare all plans at a glance</h2>
              <PlanTable plans={sorted} caption="Monthly prices in USD, lowest first. Every plan includes a real US number." />
            </>
          )}
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Which network should I choose?</h2>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-black/70 leading-relaxed">
            <li><Link href="/t-mobile" className="text-blue-600 underline">T-Mobile eSIM</Link>: nationwide 5G with strong capacity in most cities.</li>
            <li><Link href="/verizon" className="text-blue-600 underline">Verizon eSIM</Link>: broad coverage, including many rural areas, and large data plans.</li>
            <li><Link href="/att" className="text-blue-600 underline">AT&amp;T eSIM</Link>: nationwide 5G with options up to unlimited data.</li>
            <li><Link href="/t-mobile-mvno" className="text-blue-600 underline">MVNO eSIM</Link>: T-Mobile towers at the lowest monthly price.</li>
          </ul>
          <p className="text-black/70 leading-relaxed">
            New to eSIM? Start with <Link href="/kb/what-is-esim" className="text-blue-600 underline">what an eSIM is</Link> and
            the <Link href="/kb/check-device-compatibility" className="text-blue-600 underline">compatibility check</Link>.
          </p>
        </div>
      </section>
      <section className="py-20 bg-[#FAFAFA]">
        <div className="container-xl max-w-2xl">
          <h2 className="font-display text-3xl font-black text-black mb-3 text-center">Plan questions</h2>
          <p className="text-black/50 text-center mb-10">Quick answers before you choose.</p>
          <FaqList faqs={PLANS_FAQS} />
        </div>
      </section>
    </>
  );
}
