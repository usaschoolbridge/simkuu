import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { UsedFor } from "@/components/sections/used-for";
import { CarrierCards } from "@/components/sections/carrier-cards";
import { PricingSection } from "@/components/sections/pricing";
import { HowItWorks } from "@/components/sections/how-it-works";
import { SocialProof } from "@/components/sections/social-proof";
import { LiveActivity } from "@/components/sections/live-activity";
import { StickyCTA } from "@/components/sections/sticky-cta";
// Below-the-fold heavy components loaded lazily
import { LazyCoverageMap, LazyFAQ } from "@/components/lazy";
import Link from "next/link";
import { JsonLd, faqSchema } from "@/components/seo/json-ld";
import { FaqList } from "@/components/content/prose";
import { siteConfig } from "@/config/site";
import { getPublicPlans, startingPrices } from "@/lib/plans-public";

// Re-render at most every 5 minutes so real prices are in the HTML.
export const revalidate = 300;

const HOME_FAQS = [
  { question: "What is an eSIM and how does it work?", answer: "An eSIM (embedded SIM) is a digital SIM card built into your phone. Instead of inserting a physical SIM card, you scan a QR code in your phone's settings to activate service. It works exactly like a regular SIM — calls, texts, and data all included." },
  { question: "Which phones support eSIM?", answer: "Most modern smartphones support eSIM, including iPhone XS and later, Google Pixel 3 and later, Samsung Galaxy S20 and later, and many other Android devices. Check your phone's settings under Cellular or Mobile Data to confirm." },
  { question: "How quickly will I receive my eSIM after purchase?", answer: "Instantly. Your eSIM QR code is delivered to your email address within seconds of completing your purchase. You can activate it immediately — no waiting, no shipping." },
  { question: "Are there any contracts or cancellation fees?", answer: "None at all. Every Simkuu plan is month-to-month with zero contracts. You can cancel, pause, or switch plans at any time — no cancellation fees, no commitments." },
  { question: "What payment methods do you accept?", answer: "We accept Stripe (all major credit/debit cards), PayPal, Apple Pay, Google Pay, and cryptocurrency including Bitcoin, Ethereum, USDT (ERC20 & TRC20), and USDC." },
  { question: "How do I activate my eSIM?", answer: "Open your phone's Settings → Cellular/Mobile Data → Add Plan → Scan QR Code. Point your camera at the QR code we emailed you. Your eSIM is live within 5 minutes, or it's free. Our support team is available 24/7 if you need help." },
];

/** Keyword-focused questions, rendered on the server so answers are in the HTML. */
const KEYWORD_FAQS = [
  { question: "Which is the best eSIM for the USA?", answer: "It depends on why you need it. For a short trip where you only need data, a travel eSIM can work. If you need a real US phone number for OTP codes, banking, rent or work, choose a USA eSIM with a carrier number, like Simkuu on T-Mobile, Verizon, AT&T or an MVNO. See our full comparison of the best eSIMs for the USA." },
  { question: "Does a USA eSIM give me a US phone number?", answer: "Many travel eSIMs are data-only. Every Simkuu USA eSIM includes a real US mobile number with unlimited calls and texts inside the USA, so you can receive calls, SMS and verification codes." },
  { question: "Is there a prepaid USA eSIM with unlimited talk and text?", answer: "Yes. All Simkuu plans are prepaid and month to month, with unlimited US calls and texts. Data ranges from small plans to unlimited." },
  { question: "Can I receive inbound calls and SMS on a Simkuu number?", answer: "Yes. Your Simkuu number receives incoming calls and texts like any US mobile number, including SMS verification codes from US banks and apps." },
];

export const metadata: Metadata = {
  title: { absolute: "USA eSIM with a Real US Number — Live in 5 Min or Free | Simkuu" },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og?title=USA+eSIM+Provider&sub=T-Mobile+%C2%B7+Verizon+%C2%B7+AT%26T+%C2%B7+MVNO&tag=Live+in+5+min+%C2%B7+50K%2B+customers`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Premium USA eSIM Plans`,
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [`${siteConfig.url}/og?title=USA+eSIM+Provider&sub=T-Mobile+%C2%B7+Verizon+%C2%B7+AT%26T+%C2%B7+MVNO&tag=Live+in+5+min+%C2%B7+50K%2B+customers`],
    site: "@simkuu",
  },
};

export default async function HomePage() {
  const plans = await getPublicPlans();
  return (
    <>
      <JsonLd data={faqSchema([...HOME_FAQS, ...KEYWORD_FAQS])} />
      <HeroSection />
      <TrustBar />
      <WhyChooseUs />
      <UsedFor />
      <CarrierCards startingPrices={startingPrices(plans)} />
      <PricingSection initialPlans={plans} />
      <HowItWorks />
      <SocialProof />
      <LazyCoverageMap />
      <section className="py-16 bg-white">
        <div className="container-xl max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl font-black text-black mb-4">Prepaid USA eSIM plans with a real US number</h2>
          <p className="text-black/60 leading-relaxed mb-8">
            Simkuu is a prepaid USA eSIM with a real phone number on T-Mobile, Verizon, AT&amp;T or a low-cost MVNO.
            Every plan has unlimited US talk and text, inbound calls and SMS verification codes, and is live in 5 minutes or it&apos;s free.
            Compare the <Link href="/best-esim-for-usa" className="text-blue-600 underline">best eSIMs for the USA</Link>,
            find the <Link href="/cheapest-esim-usa" className="text-blue-600 underline">cheapest USA eSIM</Link>,
            or get a <Link href="/us-phone-number-esim" className="text-blue-600 underline">US phone number</Link>.
          </p>
          <FaqList faqs={KEYWORD_FAQS} />
        </div>
      </section>
      <LazyFAQ />
      <LiveActivity />
      <StickyCTA />
    </>
  );
}
