import type { Metadata } from "next";
import { WalletContent } from "@/components/dashboard/wallet-content";

export const metadata: Metadata = { title: "Wallet" };

export default function WalletPage() {
  return <WalletContent />;
}
