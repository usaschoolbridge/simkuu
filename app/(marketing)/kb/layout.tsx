import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Knowledge Base — eSIM Setup Guides & How-Tos",
  description:
    "Step-by-step guides for your Simkuu USA eSIM: checking device compatibility, activating on iPhone and Android, Dual SIM, APN settings, billing and more.",
  alternates: { canonical: `${siteConfig.url}/kb` },
  openGraph: {
    title: "Simkuu Knowledge Base",
    description: "Step-by-step guides for setting up and managing your USA eSIM.",
    url: `${siteConfig.url}/kb`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function KbLayout({ children }: { children: React.ReactNode }) {
  return children;
}
