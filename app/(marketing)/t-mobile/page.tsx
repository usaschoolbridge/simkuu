import type { Metadata } from "next";
import { CarrierPage } from "@/components/shared/carrier-page";
import { CarrierDetails } from "@/components/content/carrier-details";
import { CARRIER_CONTENT } from "@/lib/carrier-content";
import { getPublicPlans, startingPrices, formatUsd } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

// Re-render at most every 5 minutes so prices and stock in the HTML stay fresh.
export const revalidate = 300;

const TITLE = "T-Mobile eSIM USA — Real US Number, 5G, No Contract";
const DESCRIPTION = "T-Mobile USA eSIM with a real US phone number, unlimited US calls and texts, and 5G data. Plans and prices listed. Live in 5 minutes or it's free.";

export async function generateMetadata(): Promise<Metadata> {
  const plans = await getPublicPlans();
  const from = startingPrices(plans)["TMOBILE"];
  const tag = from ? `&tag=${encodeURIComponent(`From ${formatUsd(from)}/mo`)}` : "";
  const image = `${siteConfig.url}/og?title=T-Mobile+eSIM+Plans&sub=Real+US+Number+%C2%B7+5G+%C2%B7+No+Contract${tag}`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `${siteConfig.url}/t-mobile` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${siteConfig.url}/t-mobile`,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [image], site: "@simkuu" },
  };
}

export default async function TMobilePage() {
  const all = await getPublicPlans();
  const plans = all.filter((p) => p.carrierId === "TMOBILE").sort((a, b) => a.sortOrder - b.sortOrder);
  return (
    <CarrierPage
      name="T-Mobile"
      slug="tmobile"
      color="#E20074"
      tagline="USA eSIM on T-Mobile 5G"
      description="A real US number on T-Mobile's nationwide 5G network, with unlimited US calls and texts. No store, no contract, no physical SIM."
      coverage="Nationwide"
      network="5G + 4G LTE"
      heroStat={{ value: "5 min", label: "Live or It's Free" }}
      highlights={[
        { icon: "Signal", title: "Nationwide 5G", body: "T-Mobile combines low-band 5G for reach with mid-band Ultra Capacity 5G for speed in most US metro areas." },
        { icon: "Zap", title: "Fast in Cities", body: "Strong 5G capacity in cities and suburbs makes it a good fit for streaming, maps and video calls on the go." },
        { icon: "Globe", title: "Real US Number", body: "Receive OTP codes, call US numbers and use WhatsApp or iMessage with a genuine T-Mobile US number." },
      ]}
      initialPlans={plans}
    >
      <CarrierDetails content={CARRIER_CONTENT.tmobile} plans={plans} />
    </CarrierPage>
  );
}
