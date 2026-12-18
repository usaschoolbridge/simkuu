import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, ChevronRight } from "lucide-react";
import { KB_ARTICLES, getKbArticle } from "@/lib/kb-articles";
import { Prose } from "@/components/content/prose";
import { JsonLd, articleSchema, breadcrumbSchema, howToSchema } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

// Every guide is pre-rendered; unknown slugs return a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return KB_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getKbArticle(slug);
  if (!article) return { title: "Guide Not Found", robots: { index: false } };
  const url = `${siteConfig.url}/kb/${slug}`;
  return {
    // The /kb layout sets a plain title, which drops the root "%s | Simkuu" template.
    title: { absolute: `${article.title} | ${siteConfig.name}` },
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      siteName: siteConfig.name,
      type: "article",
      modifiedTime: article.updated,
    },
    twitter: { card: "summary", title: article.title, description: article.description, site: "@simkuu" },
  };
}

export default async function KbArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getKbArticle(slug);
  if (!article) notFound();

  const path = `/kb/${article.slug}`;
  const related = (article.related ?? [])
    .map((s) => getKbArticle(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const sameCategory = KB_ARTICLES.filter((a) => a.category === article.category && a.slug !== article.slug);
  const moreLinks = [...related, ...sameCategory.filter((a) => !related.includes(a))].slice(0, 4);

  const schemas: Record<string, unknown>[] = [
    articleSchema({
      title: article.title,
      description: article.description,
      slug: article.slug,
      path,
      datePublished: article.updated,
      dateModified: article.updated,
      authorName: `${siteConfig.name} Support Team`,
    }),
    breadcrumbSchema([
      { name: "Home", href: "/" },
      { name: "Knowledge Base", href: "/kb" },
      { name: article.title, href: path },
    ]),
  ];
  if (article.steps?.length) {
    schemas.push(howToSchema({ name: article.title, description: article.description, steps: article.steps, path }));
  }

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={schemas} />
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-b border-black/[0.06]">
        <div className="container-xl py-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-black/45 mb-6">
            <Link href="/" className="hover:text-black transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/kb" className="hover:text-black transition-colors">Knowledge Base</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-black/60">{article.category}</span>
          </nav>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-black max-w-3xl">{article.title}</h1>
          <p className="flex items-center gap-3 text-sm text-black/45 mt-4">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime} read</span>
            <span>·</span>
            <span>Updated <time dateTime={article.updated}>{new Date(article.updated + "T00:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time></span>
            <span>·</span>
            <span>By the {siteConfig.name} Support Team</span>
          </p>
        </div>
      </div>
      <article className="container-xl py-14">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-black/60 leading-relaxed mb-8">{article.description}</p>
          {article.steps?.length ? (
            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6 mb-10">
              <h2 className="font-display text-lg font-bold text-black mb-3">Quick steps</h2>
              <ol className="list-decimal pl-6 space-y-2 text-black/70 leading-relaxed">
                {article.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </div>
          ) : null}
          <Prose blocks={article.body} />

          <div className="mt-14 rounded-2xl bg-[#FAFAFA] border border-black/[0.06] p-6">
            <h2 className="font-display text-lg font-bold text-black mb-2">Still stuck?</h2>
            <p className="text-black/60 text-sm mb-4">
              Message our human support team 24/7 on{" "}
              <a href={`https://wa.me/${siteConfig.support.whatsapp}`} className="text-blue-600 underline">WhatsApp ({siteConfig.support.whatsappDisplay})</a>{" "}
              or email support@simkuu.com. Every eSIM is covered by our
              guarantee: live in 5 minutes or it&apos;s free.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity">Contact Support</Link>
              <Link href="/plans" className="px-6 py-2.5 rounded-full border border-black/10 text-black text-sm font-semibold hover:bg-white transition-colors">Browse USA eSIM Plans</Link>
            </div>
          </div>

          {moreLinks.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-xl font-bold text-black mb-4">Related guides</h2>
              <ul className="divide-y divide-black/[0.06] rounded-2xl border border-black/[0.06]">
                {moreLinks.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/kb/${a.slug}`} className="flex items-center justify-between px-5 py-4 hover:bg-[#FAFAFA] transition-colors">
                      <span className="text-sm text-black/75">{a.title}</span>
                      <ChevronRight className="w-4 h-4 text-black/25" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link href="/kb" className="inline-flex items-center gap-2 text-sm text-black/50 hover:text-black transition-colors mt-10">
            <ArrowLeft className="w-4 h-4" /> All guides
          </Link>
        </div>
      </article>
    </div>
  );
}
