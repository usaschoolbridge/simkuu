import type { Metadata } from "next";
import { CarrierPage } from "@/components/shared/carrier-page";
import { CarrierDetails } from "@/components/content/carrier-details";
import { CARRIER_CONTENT } from "@/lib/carrier-content";
import { getPublicPlans, startingPrices, formatUsd } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

// Re-render at most every 5 minutes so prices and stock in the HTML stay fresh.
export const revalidate = 300;

const TITLE = "AT&T eSIM USA — Real US Number, 5G, No Contract";
const DESCRIPTION = "AT&T USA eSIM with a real US phone number, unlimited US calls and texts, and plans from 10 GB to unlimited data. Live in 5 minutes or it's free.";

export async function generateMetadata(): Promise<Metadata> {
  const plans = await getPublicPlans();
  const from = startingPrices(plans)["ATT"];
  const tag = from ? `&tag=${encodeURIComponent(`From ${formatUsd(from)}/mo`)}` : "";
  const image = `${siteConfig.url}/og?title=AT%26T+eSIM+Plans&sub=Real+US+Number+%C2%B7+5G%2B+%C2%B7+No+Contract${tag}`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `${siteConfig.url}/att` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${siteConfig.url}/att`,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [image], site: "@simkuu" },
  };
}

export default async function ATTPage() {
  const all = await getPublicPlans();
  const plans = all.filter((p) => p.carrierId === "ATT").sort((a, b) => a.sortOrder - b.sortOrder);
  return (
    <CarrierPage
      name="AT&T"
      slug="att"
      color="#00A8E0"
      tagline="USA eSIM on the AT&T network"
      description="A real US number on AT&T's nationwide 5G network, with unlimited US calls and texts and data plans up to unlimited. No store, no contract."
      coverage="Nationwide"
      network="5G / 5G+"
      heroStat={{ value: "5 min", label: "Live or It's Free" }}
      highlights={[
        { icon: "Shield", title: "Built FirstNet", body: "AT&T built and runs FirstNet, the US public-safety network. Consumer lines use AT&T's regular network." },
        { icon: "Signal", title: "Strong in Cities", body: "Many users find AT&T solid in cities and inside buildings. Check the coverage map for your addresses." },
        { icon: "Globe", title: "Unlimited Option", body: "Pick a small data plan to save money or an unlimited plan if you use a lot of mobile data." },
      ]}
      initialPlans={plans}
    >
      <CarrierDetails content={CARRIER_CONTENT.att} plans={plans} />
    </CarrierPage>
  );
}
