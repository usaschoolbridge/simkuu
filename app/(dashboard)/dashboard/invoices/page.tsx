import type { Metadata } from "next";
import { InvoicesContent } from "@/components/dashboard/invoices-content";

export const metadata: Metadata = { title: "Invoices" };

export default function InvoicesPage() {
  return <InvoicesContent />;
}
