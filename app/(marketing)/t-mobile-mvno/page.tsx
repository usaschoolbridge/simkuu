import type { Metadata } from "next";
import { CarrierPage } from "@/components/shared/carrier-page";
import { CarrierDetails } from "@/components/content/carrier-details";
import { CARRIER_CONTENT } from "@/lib/carrier-content";
import { getPublicPlans, startingPrices, formatUsd } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

// Re-render at most every 5 minutes so prices and stock in the HTML stay fresh.
export const revalidate = 300;

const TITLE = "MVNO eSIM USA on T-Mobile Network — Low Cost, No Contract";
const DESCRIPTION = "Low-cost USA eSIM on the T-Mobile network through an MVNO such as Mint Mobile. Real US number, unlimited US calls and texts. Live in 5 minutes or it's free.";

export async function generateMetadata(): Promise<Metadata> {
  const plans = await getPublicPlans();
  const from = startingPrices(plans)["MVNO"];
  const tag = from ? `&tag=${encodeURIComponent(`From ${formatUsd(from)}/mo`)}` : "";
  const image = `${siteConfig.url}/og?title=MVNO+eSIM+USA&sub=T-Mobile+Network+%C2%B7+Low+Cost+%C2%B7+No+Contract${tag}`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `${siteConfig.url}/t-mobile-mvno` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${siteConfig.url}/t-mobile-mvno`,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [image], site: "@simkuu" },
  };
}

export default async function MVNOPage() {
  const all = await getPublicPlans();
  const plans = all.filter((p) => p.carrierId === "MVNO").sort((a, b) => a.sortOrder - b.sortOrder);
  return (
    <CarrierPage
      name="T-Mobile MVNO"
      slug="mvno"
      color="#8B5CF6"
      tagline="Low-cost eSIM on T-Mobile's network"
      description="MVNO plans, such as Mint Mobile, run on T-Mobile's towers for a lower monthly price. Real US number, unlimited US calls and texts, no contract."
      coverage="T-Mobile towers"
      network="5G via T-Mobile"
      heroStat={{ value: "5 min", label: "Live or It's Free" }}
      highlights={[
        { icon: "Zap", title: "T-Mobile Towers", body: "MVNO lines use T-Mobile's network, so coverage is similar. Speeds can dip at very busy times due to priority." },
        { icon: "Shield", title: "No Contracts", body: "Month to month only. Stop renewing whenever you like from your dashboard." },
        { icon: "Globe", title: "Lowest Monthly Cost", body: "A good fit if you mostly use Wi-Fi and want a US number with a modest data allowance." },
      ]}
      initialPlans={plans}
    >
      <CarrierDetails content={CARRIER_CONTENT.mvno} plans={plans} />
    </CarrierPage>
  );
}
