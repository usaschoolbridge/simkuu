import type { Metadata } from "next";
import Link from "next/link";
import { PricingSection } from "@/components/sections/pricing";
import { Reveal } from "@/components/motion/reveal";
import { PlanTable } from "@/components/content/plan-table";
import { FaqList } from "@/components/content/prose";
import { JsonLd, breadcrumbSchema, faqSchema, plansProductSchema } from "@/components/seo/json-ld";
import { getPublicPlans, CARRIER_LABELS, formatUsd } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

// Re-render at most every 5 minutes so the prices in the HTML stay current.
export const revalidate = 300;

const PRICING_FAQS = [
  { question: "What does a Simkuu USA eSIM cost?", answer: "Prices depend on the network and data allowance. The table on this page lists every current plan with its monthly price in US dollars. Every plan includes a real US number with unlimited calls and texts inside the USA." },
  { question: "Are there activation fees or hidden charges?", answer: "No. The price you see at checkout is the price you pay for that month. There is no activation fee, no contract and no early termination fee." },
  { question: "Is there a refund if the eSIM doesn't work?", answer: "Yes. If your eSIM is not live within 5 minutes, it's free. You can also request a refund within 24 hours of purchase if the eSIM has not been activated, and technical problems on our side are refunded or replaced. See the refund policy for full details." },
  { question: "Do plans renew automatically?", answer: "Plans are month to month. You can stop renewing at any time from your dashboard before the next billing date." },
];

export async function generateMetadata(): Promise<Metadata> {
  const plans = await getPublicPlans();
  const low = plans.length ? Math.min(...plans.map((p) => Number(p.price))) : null;
  const from = low != null ? ` Plans from ${formatUsd(low)}/mo.` : "";
  const description = `USA eSIM prices for T-Mobile, Verizon, AT&T and MVNO plans with a real US number.${from} No contract, no activation fee, live in 5 minutes or it's free.`;
  const tag = low != null ? `&tag=${encodeURIComponent(`From ${formatUsd(low)}/mo`)}` : "";
  const image = `${siteConfig.url}/og?title=USA+eSIM+Pricing&sub=No+contracts+%C2%B7+No+hidden+fees${tag}`;
  return {
    title: "USA eSIM Prices — All Plans Compared",
    description,
    alternates: { canonical: `${siteConfig.url}/pricing` },
    openGraph: {
      title: "USA eSIM Prices — All Plans Compared",
      description,
      url: `${siteConfig.url}/pricing`,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: "USA eSIM Prices — Simkuu", description, images: [image], site: "@simkuu" },
  };
}

export default async function PricingPage() {
  const plans = await getPublicPlans();
  const sorted = [...plans].sort((a, b) => Number(a.price) - Number(b.price));
  const product = plansProductSchema({
    name: `${siteConfig.name} USA eSIM`,
    description: "USA eSIM plans with a real US number on T-Mobile, Verizon, AT&T or an MVNO. Unlimited US calls and texts, monthly data, no contract.",
    url: "/pricing",
    plans: plans.map((p) => ({ id: p.id, name: p.name, price: Number(p.price), dataAmount: p.data, carrierName: CARRIER_LABELS[p.carrierId] ?? p.carrierId, inStock: p.inStock })),
  });
  const schemas: Record<string, unknown>[] = [
    breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Pricing", href: "/pricing" }]),
    faqSchema(PRICING_FAQS),
  ];
  if (product) schemas.push(product);

  return (
    <>
      <JsonLd data={schemas} />
      <section className="pt-32 pb-4">
        <div className="container-xl text-center">
          <Reveal variant="fadeUp">
            <h1 className="font-display text-5xl md:text-7xl font-black text-black tracking-tight mb-4">
              USA eSIM <span className="text-gradient">pricing</span>
            </h1>
          </Reveal>
          <Reveal variant="fadeUp" delay={0.1}>
            <p className="text-xl text-black/50 max-w-2xl mx-auto">
              Every plan includes a real US number with unlimited US calls and texts. No contracts, no hidden fees,
              no activation charges. Live in 5 minutes or it&apos;s free.
            </p>
          </Reveal>
        </div>
      </section>
      <PricingSection initialPlans={plans} />
      <section className="py-16 bg-white">
        <div className="container-xl max-w-4xl">
          {sorted.length > 0 && (
            <>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-black mb-4">All USA eSIM plans, lowest price first</h2>
              <PlanTable plans={sorted} caption="Monthly prices in USD. Stock updates every few minutes." />
            </>
          )}
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">How to pick the right plan</h2>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-black/70 leading-relaxed">
            <li><strong>Mostly on Wi-Fi?</strong> A small data plan or an MVNO plan keeps your US number active for OTP codes, calls and texts at the lowest cost.</li>
            <li><strong>Maps, messaging and social every day?</strong> 10 GB to 30 GB a month covers most people.</li>
            <li><strong>Streaming, hotspot or working on the go?</strong> Choose a 50 GB, 100 GB or unlimited plan.</li>
            <li><strong>Spending time outside big cities?</strong> Compare networks on our <Link href="/coverage" className="text-blue-600 underline">coverage page</Link> first.</li>
          </ul>
          <p className="text-black/70 leading-relaxed mb-5">
            Not sure? Read <Link href="/kb/choosing-your-plan" className="text-blue-600 underline">how to choose your plan</Link> or
            see our <Link href="/refund" className="text-blue-600 underline">refund policy</Link>.
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Pricing FAQ</h2>
          <FaqList faqs={PRICING_FAQS} />
        </div>
      </section>
    </>
  );
}
