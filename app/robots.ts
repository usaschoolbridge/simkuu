import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/dashboard/",
          "/checkout/",
          "/api/",
        ],
      },
      {
        // Bulk dataset scraper only. Search and AI-answer crawlers (Googlebot,
        // Bingbot, GPTBot, ChatGPT-User, ClaudeBot, PerplexityBot) are allowed so
        // Simkuu can show up in AI search answers.
        userAgent: ["CCBot"],
        disallow: ["/"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
