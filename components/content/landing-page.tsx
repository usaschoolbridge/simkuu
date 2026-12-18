import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Check } from "lucide-react";
import type { LandingPage } from "@/lib/landing-pages";
import { Prose, FaqList } from "@/components/content/prose";
import { PlanTable } from "@/components/content/plan-table";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema } from "@/components/seo/json-ld";
import type { PublicPlan } from "@/lib/plans-public";
import { siteConfig } from "@/config/site";

export function landingMetadata(page: LandingPage): Metadata {
  const url = `${siteConfig.url}/${page.slug}`;
  const image = `${siteConfig.url}/og?title=${encodeURIComponent(page.h1)}&sub=${encodeURIComponent("Real US number · Live in 5 min or free")}`;
  return {
    title: { absolute: `${page.metaTitle} | ${siteConfig.name}` },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url, siteName: siteConfig.name, type: "article", modifiedTime: page.updated, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.metaDescription, images: [image], site: "@simkuu" },
  };
}

/** Server-rendered audience landing page: quick answer, guide, live plans, FAQ. */
export function LandingPageView({ page, plans }: { page: LandingPage; plans: PublicPlan[] }) {
  const path = `/${page.slug}`;
  const inStockFirst = [...plans].sort(
    (a, b) => Number(b.inStock) - Number(a.inStock) || Number(a.price) - Number(b.price)
  );
  return (
    <div className="min-h-screen bg-white">
      <JsonLd
        data={[
          articleSchema({ title: page.h1, description: page.metaDescription, slug: page.slug, path, datePublished: page.updated, dateModified: page.updated, authorName: `${siteConfig.name} Team` }),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: page.h1, href: path }]),
          faqSchema(page.faqs),
        ]}
      />
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-b border-black/[0.06]">
        <div className="container-xl pt-32 pb-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-black/45 mb-6">
            <Link href="/" className="hover:text-black transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-black/60">{page.eyebrow}</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl font-black text-black tracking-tight max-w-4xl">{page.h1}</h1>
          <p className="text-lg md:text-xl text-black/55 max-w-3xl mt-5 leading-relaxed">{page.intro}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/plans" className="px-7 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold shadow-md shadow-blue-500/20 hover:opacity-90 transition-opacity">See plans and prices</Link>
            <Link href="/kb/check-device-compatibility" className="px-7 py-3 rounded-full border border-black/10 bg-white text-black text-sm font-semibold hover:bg-[#FAFAFA] transition-colors">Check my phone</Link>
          </div>
          <p className="text-sm text-black/40 mt-6">
            Updated <time dateTime={page.updated}>{new Date(page.updated + "T00:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time> · By the {siteConfig.name} Team
          </p>
        </div>
      </div>

      <article className="container-xl py-14">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6 mb-10">
            <h2 className="font-display text-lg font-bold text-black mb-3">Quick answer</h2>
            <ul className="space-y-2.5">
              {page.quickAnswer.map((q) => (
                <li key={q} className="flex gap-2.5 text-black/75 leading-relaxed">
                  <Check className="w-4 h-4 mt-1 shrink-0 text-blue-600" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          <Prose blocks={page.body} />

          {inStockFirst.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-black mb-4">Current Simkuu plans and prices</h2>
              <PlanTable plans={inStockFirst} caption="Monthly prices in USD. Every plan includes a real US number with unlimited US calls and texts." />
            </div>
          )}

          <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Frequently asked questions</h2>
          <FaqList faqs={page.faqs} />

          {page.sources?.length ? (
            <div className="mt-10 text-sm text-black/50">
              <h2 className="font-semibold text-black/70 mb-2">Sources</h2>
              <ul className="list-disc pl-5 space-y-1">
                {page.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-black">{s.label}</a> (checked December 2026)</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-14">
            <h2 className="font-display text-xl font-bold text-black mb-4">Related guides</h2>
            <ul className="divide-y divide-black/[0.06] rounded-2xl border border-black/[0.06]">
              {page.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="flex items-center justify-between px-5 py-4 hover:bg-[#FAFAFA] transition-colors">
                    <span className="text-sm text-black/75">{r.label}</span>
                    <ChevronRight className="w-4 h-4 text-black/25" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
