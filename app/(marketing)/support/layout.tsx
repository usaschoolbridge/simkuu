import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Support Center — eSIM Help, Activation & Refunds",
  description:
    "Get help with your Simkuu USA eSIM: installation on iPhone and Android, device compatibility, activation times, refunds, and 24/7 contact options.",
  alternates: { canonical: `${siteConfig.url}/support` },
  openGraph: {
    title: "Simkuu Support Center",
    description: "Help with installing, activating and managing your Simkuu USA eSIM.",
    url: `${siteConfig.url}/support`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
