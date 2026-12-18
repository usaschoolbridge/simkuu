import { siteConfig } from "@/config/site";
import { BLOG_POSTS } from "@/lib/blog-posts";
import type { BlogBlock } from "@/lib/blog-posts";
import { KB_ARTICLES } from "@/lib/kb-articles";
import { LANDING_PAGES } from "@/lib/landing-pages";
import { CARRIER_CONTENT } from "@/lib/carrier-content";
import { CARRIER_LABELS, formatUsd, getPublicPlans, type PublicPlan } from "@/lib/plans-public";

const U = siteConfig.url;

function planLines(plans: PublicPlan[]) {
  if (plans.length === 0) return ["- Current plans and prices: " + U + "/pricing"];
  const order = ["TMOBILE", "VERIZON", "ATT", "MVNO"];
  return order.flatMap((cid) => {
    const mine = plans.filter((p) => p.carrierId === cid).sort((a, b) => Number(a.price) - Number(b.price));
    if (!mine.length) return [];
    const list = mine.map((p) => `${p.name}: ${p.data} data, ${formatUsd(Number(p.price))}/month${p.inStock ? "" : " (currently sold out)"}`).join("; ");
    return [`- ${CARRIER_LABELS[cid]}${cid === "MVNO" ? " (T-Mobile network)" : ""}: ${list}`];
  });
}

const KEY_FACTS = [
  "- Activation guarantee: live in 5 minutes or your eSIM is free",
  "- Trusted by 50,000+ customers, many of them Indians living, studying or working in the USA",
  "- Every plan includes a real US mobile number (carrier number, not VoIP) with unlimited calls and texts within the USA",
  "- Plans are month to month; no contract, no activation fee",
  "- Area code available on request, subject to availability",
  "- eSIM delivered by QR code by email and in the customer dashboard",
  "- Works on eSIM-capable, carrier-unlocked phones (most iPhone XS/XR and newer, Google Pixel 3 and newer, Samsung Galaxy S20 and newer)",
  "- Refunds: full refund within 24 hours if the eSIM has not been activated; refund or free replacement for technical errors on our side",
  "- Support: human support team 24/7 on WhatsApp (+1 805 236 0454) and email (support@simkuu.com)",
  `- Company: Simkuu Inc., 2093 Philadelphia Pike, Suite 1234, Claymont, DE 19703, United States`,
];

export async function buildLlmsTxt() {
  const plans = await getPublicPlans();
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} sells USA eSIMs with a real US phone number on T-Mobile, Verizon, AT&T or an MVNO on the T-Mobile network. Live in 5 minutes or it's free. No contract.`,
    "",
    "## Key facts",
    ...KEY_FACTS,
    "",
    "## Current plans (USD, monthly, unlimited US calls and texts on all plans)",
    ...planLines(plans),
    `- Prices update automatically from our catalogue. Live table: ${U}/pricing`,
    "",
    "## Main pages",
    `- [Plans](${U}/plans): compare every plan`,
    `- [Pricing](${U}/pricing): all plans, lowest price first`,
    `- [Coverage](${U}/coverage): T-Mobile vs Verizon vs AT&T coverage and official maps`,
    ...Object.values(CARRIER_CONTENT).map((c) => `- [${c.name} eSIM](${U}${c.path})`),
    `- [Refund policy](${U}/refund)`,
    `- [Contact](${U}/contact)`,
    "",
    "## Guides by audience",
    ...Object.values(LANDING_PAGES).map((p) => `- [${p.h1}](${U}/${p.slug}): ${p.metaDescription}`),
    "",
    "## Knowledge base",
    ...KB_ARTICLES.map((a) => `- [${a.title}](${U}/kb/${a.slug})`),
    "",
    "## Blog",
    ...BLOG_POSTS.map((p) => `- [${p.title}](${U}/blog/${p.slug})`),
    "",
    "## Optional",
    `- [Full text of guides and FAQs](${U}/llms-full.txt)`,
    `- [Sitemap](${U}/sitemap.xml)`,
    "",
  ].join("\n");
}

function blocksToText(blocks: BlogBlock[]) {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "h2": return `\n### ${b.text}`;
        case "h3": return `\n#### ${b.text}`;
        case "ul": return b.items.map((i) => `- ${i}`).join("\n");
        case "ol": return b.items.map((i, n) => `${n + 1}. ${i}`).join("\n");
        default: return b.text;
      }
    })
    .join("\n\n");
}

export async function buildLlmsFullTxt() {
  const head = await buildLlmsTxt();
  const parts: string[] = [head, "\n---\n# Full content\n"];
  for (const c of Object.values(CARRIER_CONTENT)) {
    parts.push(`## ${c.name} eSIM (${U}${c.path})\n\n${blocksToText(c.body)}\n\n### FAQ\n${c.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n")}`);
  }
  for (const p of Object.values(LANDING_PAGES)) {
    parts.push(`## ${p.h1} (${U}/${p.slug})\n\n${p.intro}\n\n${p.quickAnswer.map((q) => `- ${q}`).join("\n")}\n\n${blocksToText(p.body)}\n\n### FAQ\n${p.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n")}`);
  }
  for (const a of KB_ARTICLES) {
    const steps = a.steps?.length ? `\n\n${a.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}` : "";
    parts.push(`## ${a.title} (${U}/kb/${a.slug})\n\n${a.description}${steps}\n\n${blocksToText(a.body)}`);
  }
  for (const b of BLOG_POSTS) {
    parts.push(`## ${b.title} (${U}/blog/${b.slug})\n\n${b.excerpt}\n\n${blocksToText(b.body)}`);
  }
  return parts.join("\n\n");
}
