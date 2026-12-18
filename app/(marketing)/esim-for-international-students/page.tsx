import { LANDING_PAGES } from "@/lib/landing-pages";
import { LandingPageView, landingMetadata } from "@/components/content/landing-page";
import { getPublicPlans } from "@/lib/plans-public";

// Re-render at most every 5 minutes so the plan table stays current.
export const revalidate = 300;

const PAGE = LANDING_PAGES["esim-for-international-students"];

export const metadata = landingMetadata(PAGE);

export default async function Page() {
  const plans = await getPublicPlans();
  return <LandingPageView page={PAGE} plans={plans} />;
}
