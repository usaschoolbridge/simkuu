import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = { title: "Admin — Simkuu", robots: { index: false, follow: false } };

export default function AdminPage() {
  console.log("[DEBUG] ADMIN PAGE RENDERED — /admin route reached");
  return <AdminDashboard />;
}
