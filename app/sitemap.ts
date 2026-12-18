import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { KB_ARTICLES } from "@/lib/kb-articles";
import { LANDING_PAGES } from "@/lib/landing-pages";

const BASE = siteConfig.url;

// Date the static pages last changed. Update it when page content changes;
// a lastmod that changes on every request is ignored by Google.
const STATIC_LAST_MODIFIED = new Date("2026-12-18");

// Static marketing pages
const STATIC_PAGES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/plans", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/coverage", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/t-mobile", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/verizon", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/att", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/t-mobile-mvno", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/blog", priority: 0.7, changeFrequency: "daily" as const },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/pricing", priority: 0.8, changeFrequency: "daily" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/refund", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/support", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/kb", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/shipping", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/cancellation", priority: 0.3, changeFrequency: "yearly" as const },
];


export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE}${path}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency,
    priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.isoDate),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const landingEntries: MetadataRoute.Sitemap = Object.values(LANDING_PAGES).map((p) => ({
    url: `${BASE}/${p.slug}`,
    lastModified: new Date(p.updated),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const kbEntries: MetadataRoute.Sitemap = KB_ARTICLES.map((a) => ({
    url: `${BASE}/kb/${a.slug}`,
    lastModified: new Date(a.updated),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...landingEntries, ...blogEntries, ...kbEntries];
}
