import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import Image from "next/image";
import { BLOG_POSTS, blogImageUrl, getBlogPost, type BlogBlock } from "@/lib/blog-posts";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

// Pre-render every post; any other slug is a real 404 (not a soft 404).
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post Not Found", robots: { index: false } };
  const url = `${siteConfig.url}/blog/${slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      siteName: siteConfig.name,
      type: "article",
      publishedTime: post.isoDate,
      images: [{ url: blogImageUrl(post.image, 1200, 630, true), width: 1200, height: 630, alt: post.image.alt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [blogImageUrl(post.image, 1200, 630, true)], site: "@simkuu" },
  };
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">{block.text}</h2>;
    case "h3":
      return <h3 className="font-display text-xl font-bold text-black mt-8 mb-3">{block.text}</h3>;
    case "ul":
      return (
        <ul className="list-disc pl-6 space-y-2 mb-6 text-black/70 leading-relaxed">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal pl-6 space-y-2 mb-6 text-black/70 leading-relaxed">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ol>
      );
    default:
      return <p className="text-black/70 leading-relaxed mb-5">{block.text}</p>;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <JsonLd
        data={[
          articleSchema({ title: post.title, description: post.excerpt, slug: post.slug, datePublished: post.isoDate, authorName: `${siteConfig.name} Team`, image: blogImageUrl(post.image, 1200, 630, true) }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-b border-black/[0.06]">
        <div className="container-xl py-16">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-black/50 hover:text-black transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <p className="flex items-center gap-3 text-sm text-blue-600 font-medium mb-3">
            <time dateTime={post.isoDate}>{post.date}</time>
            <span className="flex items-center gap-1 text-black/40"><Clock className="w-3.5 h-3.5" /> {post.readTime} min read</span>
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-black max-w-3xl">{post.title}</h1>
        </div>
      </div>
      <article className="container-xl py-16">
        <div className="max-w-3xl mx-auto">
          <figure className="relative aspect-[16/9] -mt-28 mb-10 overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br from-blue-50 to-purple-50">
            <Image
              src={blogImageUrl(post.image, 1200, 675)}
              alt={post.image.alt}
              fill
              priority
              unoptimized
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </figure>
          <p className="text-lg text-black/60 leading-relaxed mb-8">{post.excerpt}</p>
          {post.body.map((block, i) => <Block key={i} block={block} />)}
          <div className="mt-16 pt-8 border-t border-black/[0.06] flex flex-wrap gap-3">
            <Link href="/plans" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity">
              Browse USA eSIM Plans →
            </Link>
            <Link href="/coverage" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/10 text-black font-semibold text-sm hover:bg-black/[0.03] transition-colors">
              Check Coverage
            </Link>
          </div>
          <div className="mt-16">
            <h2 className="font-display text-xl font-bold text-black mb-4">More from the blog</h2>
            <ul className="space-y-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="text-blue-600 hover:underline">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
