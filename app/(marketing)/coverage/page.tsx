import type { Metadata } from "next";
import Link from "next/link";
import { CoverageMap } from "@/components/sections/coverage-map";
import { Reveal } from "@/components/motion/reveal";
import { FaqList } from "@/components/content/prose";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

const DESCRIPTION =
  "Compare USA eSIM coverage on T-Mobile, Verizon, AT&T and MVNO networks, with links to each carrier's official coverage map and tips for picking the right network.";

export const metadata: Metadata = {
  title: "USA eSIM Coverage — T-Mobile vs Verizon vs AT&T",
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/coverage` },
  openGraph: {
    title: "USA eSIM Coverage — T-Mobile vs Verizon vs AT&T",
    description: DESCRIPTION,
    url: `${siteConfig.url}/coverage`,
    siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/og?title=USA+eSIM+Coverage&sub=T-Mobile+%C2%B7+Verizon+%C2%B7+AT%26T+%C2%B7+MVNO`, width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "USA eSIM Coverage", description: DESCRIPTION, images: [`${siteConfig.url}/og?title=USA+eSIM+Coverage&sub=All+50+States`], site: "@simkuu" },
};

const NETWORKS = [
  { name: "T-Mobile", href: "/t-mobile", map: "https://www.t-mobile.com/coverage/coverage-map", strengths: "Wide 5G availability and strong mid-band 5G capacity in most metro areas", watch: "Signal can be weaker in some remote rural areas" },
  { name: "Verizon", href: "/verizon", map: "https://www.verizon.com/coverage-map/", strengths: "Broad 4G LTE coverage, including many rural areas and highways; 5G Ultra Wideband in many cities", watch: "Fastest 5G is concentrated in cities" },
  { name: "AT&T", href: "/att", map: "https://www.att.com/maps/wireless-coverage.html", strengths: "Large nationwide 5G network, 5G+ in many cities, often solid indoors", watch: "Check rural addresses on the map" },
  { name: "MVNO (T-Mobile network)", href: "/t-mobile-mvno", map: "https://www.t-mobile.com/coverage/coverage-map", strengths: "Same T-Mobile towers at a lower monthly price", watch: "Can be deprioritized on very busy towers" },
];

const COVERAGE_FAQS = [
  { question: "Which US network has the best coverage?", answer: "No single network is best everywhere. Verizon is known for broad rural coverage, T-Mobile for strong 5G capacity in cities, and AT&T for a large nationwide 5G network. The best choice is the network with the strongest signal at the addresses where you will spend most of your time." },
  { question: "How do I check coverage before I buy?", answer: "Type your home, work or campus address into the official coverage map for each carrier (linked on this page). Look at both 5G and 4G LTE layers, and check indoor coverage if the map shows it." },
  { question: "Does the eSIM work in all 50 states?", answer: "All three national networks cover all 50 states, but coverage inside each state varies, especially in remote areas. Alaska and Hawaii coverage can be more limited than on the mainland." },
  { question: "Can I switch networks if the signal is weak?", answer: "Yes. Contact support and we'll help you move to a different network. Each eSIM is tied to one network, so switching means a new QR code." },
];

export default function CoveragePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Coverage", href: "/coverage" }]), faqSchema(COVERAGE_FAQS)]} />
      <section className="pt-32 pb-8">
        <div className="container-xl text-center">
          <Reveal variant="fadeUp">
            <h1 className="font-display text-5xl md:text-6xl font-black text-black tracking-tight mb-4">
              USA eSIM coverage <span className="text-gradient">by network</span>
            </h1>
          </Reveal>
          <Reveal variant="fadeUp" delay={0.1}>
            <p className="text-xl text-black/50 max-w-2xl mx-auto">
              See which networks are available in major US cities, then confirm your exact address on the carrier&apos;s official map.
            </p>
          </Reveal>
        </div>
      </section>
      <CoverageMap />
      <section className="py-16 bg-white">
        <div className="container-xl max-w-4xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mb-4">T-Mobile vs Verizon vs AT&amp;T coverage</h2>
          <div className="overflow-x-auto rounded-2xl border border-black/[0.06]">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAFAFA] text-black/50">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Network</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Strengths</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Keep in mind</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Official map</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {NETWORKS.map((n) => (
                  <tr key={n.name}>
                    <th scope="row" className="px-5 py-3 font-semibold"><Link href={n.href} className="text-blue-600 hover:underline">{n.name}</Link></th>
                    <td className="px-5 py-3 text-black/70">{n.strengths}</td>
                    <td className="px-5 py-3 text-black/70">{n.watch}</td>
                    <td className="px-5 py-3"><a href={n.map} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Open map</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">How to choose a network in 3 steps</h2>
          <ol className="list-decimal pl-6 space-y-2 mb-6 text-black/70 leading-relaxed">
            <li>List the places you will spend the most time: home, work or campus, and any regular trips.</li>
            <li>Check each address on the official T-Mobile, Verizon and AT&amp;T maps above.</li>
            <li>Pick the network with the strongest signal there, then choose a data allowance on the <Link href="/plans" className="text-blue-600 underline">plans page</Link>.</li>
          </ol>
          <p className="text-black/70 leading-relaxed mb-5">
            Already set up but seeing no bars? Read <Link href="/kb/no-signal-after-activation" className="text-blue-600 underline">no signal after activation</Link>.
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Coverage FAQ</h2>
          <FaqList faqs={COVERAGE_FAQS} />
        </div>
      </section>
    </>
  );
}
