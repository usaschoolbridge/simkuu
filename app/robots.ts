import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Private or non-content areas: account pages, checkout, APIs, internal previews.
const PRIVATE_PATHS = [
  "/admin/",
  "/admin-login",
  "/dashboard/",
  "/checkout",
  "/api/",
  "/login",
  "/signup",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/ref/",
  "/preview-hyperspeed",
];

// Search engines and AI assistants we want to read the public site, so Simkuu
// can appear in Google, Bing, ChatGPT, Claude, Perplexity, Gemini and Copilot answers.
const SEARCH_AND_AI_BOTS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "meta-externalagent",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      // Named groups make the intent explicit; a bot that matches a named group
      // ignores the "*" group, so the private paths are repeated here.
      { userAgent: SEARCH_AND_AI_BOTS, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: PRIVATE_PATHS },
      // Bulk dataset scraper only.
      { userAgent: ["CCBot"], disallow: ["/"] },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
