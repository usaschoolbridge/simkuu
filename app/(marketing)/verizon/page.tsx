import type { Metadata } from "next";
import { CarrierPage } from "@/components/shared/carrier-page";
import { CarrierDetails } from "@/components/content/carrier-details";
import { CARRIER_CONTENT } from "@/lib/carrier-content";
import { getPublicPlans, startingPrices, formatUsd } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

// Re-render at most every 5 minutes so prices and stock in the HTML stay fresh.
export const revalidate = 300;

const TITLE = "Verizon eSIM USA — Real US Number, 5G, No Contract";
const DESCRIPTION = "Verizon USA eSIM with a real US phone number, unlimited US calls and texts, and 25 GB to 100 GB data plans. Live in 5 minutes or it's free.";

export async function generateMetadata(): Promise<Metadata> {
  const plans = await getPublicPlans();
  const from = startingPrices(plans)["VERIZON"];
  const tag = from ? `&tag=${encodeURIComponent(`From ${formatUsd(from)}/mo`)}` : "";
  const image = `${siteConfig.url}/og?title=Verizon+eSIM+Plans&sub=Real+US+Number+%C2%B7+5G+%C2%B7+No+Contract${tag}`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `${siteConfig.url}/verizon` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${siteConfig.url}/verizon`,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [image], site: "@simkuu" },
  };
}

export default async function VerizonPage() {
  const all = await getPublicPlans();
  const plans = all.filter((p) => p.carrierId === "VERIZON").sort((a, b) => a.sortOrder - b.sortOrder);
  return (
    <CarrierPage
      name="Verizon"
      slug="verizon"
      color="#CD040B"
      tagline="USA eSIM on the Verizon network"
      description="A real US number on Verizon's nationwide network, known for broad coverage including many rural areas. Unlimited US calls and texts, no contract."
      coverage="Nationwide"
      network="5G UW + 4G LTE"
      heroStat={{ value: "5 min", label: "Live or It's Free" }}
      highlights={[
        { icon: "Shield", title: "Broad Coverage", body: "Verizon's 4G LTE network reaches many rural areas and highways, which helps if you travel outside big cities." },
        { icon: "Zap", title: "5G Ultra Wideband", body: "Verizon's C-band 5G Ultra Wideband brings faster speeds in many US cities." },
        { icon: "Signal", title: "Big Data Plans", body: "Choose larger monthly data allowances if you stream, tether or work on the go." },
      ]}
      initialPlans={plans}
    >
      <CarrierDetails content={CARRIER_CONTENT.verizon} plans={plans} />
    </CarrierPage>
  );
}
