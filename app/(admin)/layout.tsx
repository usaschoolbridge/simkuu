import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import { AdminShell } from "@/components/admin/admin-shell";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const hdrs = await headers();
  const all = jar.getAll();
  const session = jar.get(ADMIN_COOKIE_NAME);
  const token = session?.value;

  console.log("[DEBUG] ADMIN LAYOUT");
  console.log("[DEBUG] pathname (x-invoke-path/x-matched-path/next-url):", hdrs.get("x-invoke-path"), hdrs.get("x-matched-path"), hdrs.get("next-url"));
  console.log("[DEBUG] cookies count:", all.length, "names:", all.map((c) => c.name).join(","));
  console.log("[DEBUG] session cookie present:", !!session, "value length:", token?.length ?? 0);
  console.log("[DEBUG] hasToken:", !!token);
  console.log("[DEBUG] runtime NEXT_RUNTIME:", process.env.NEXT_RUNTIME);
  console.log("[DEBUG] NODE_ENV:", process.env.NODE_ENV);
  console.log("[DEBUG] ADMIN_SECRET_KEY set:", !!process.env.ADMIN_SECRET_KEY, "AUTH_SECRET set:", !!process.env.AUTH_SECRET);

  if (!token) {
    console.log("[DEBUG] REDIRECTING TO LOGIN — reason: no session cookie");
    redirect("/admin-login");
  }
  // Log verify result too (per your instructions), but do NOT act on it
  const verifyResult = verifyAdminToken(token);
  console.log("[DEBUG] verifyAdminToken result:", verifyResult);
  console.log("[DEBUG] ADMIN LAYOUT — rendering AdminShell");
  return <AdminShell>{children}</AdminShell>;
}
