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

  // console.error survives next.config removeConsole (which strips console.log)
  console.error("[ADMINDBG] ADMIN LAYOUT reached | marker=VERSION-CHECK-ALPHA-7Q2");
  console.error("[ADMINDBG] matched-path:", hdrs.get("x-matched-path"), "| next-url:", hdrs.get("next-url"));
  console.error("[ADMINDBG] cookie count:", all.length, "| names:", all.map((c) => c.name).join(","));
  console.error("[ADMINDBG] session present:", !!session, "| token length:", token?.length ?? 0);
  console.error("[ADMINDBG] NEXT_RUNTIME:", process.env.NEXT_RUNTIME, "| NODE_ENV:", process.env.NODE_ENV);
  console.error("[ADMINDBG] ADMIN_SECRET_KEY set:", !!process.env.ADMIN_SECRET_KEY, "| AUTH_SECRET set:", !!process.env.AUTH_SECRET);

  if (!token) {
    console.error("[ADMINDBG] REDIRECTING TO /admin-login — reason: no session cookie in this request");
    // Encode what the layout actually saw into the redirect so it's observable
    // without Vercel log access. Temporary diagnostic.
    const dbg = `count-${all.length}_names-${all.map((c) => c.name).join(".") || "NONE"}`;
    redirect("/admin-login?dbg=" + encodeURIComponent(dbg));
  }
  console.error("[ADMINDBG] verifyAdminToken result:", verifyAdminToken(token), "| rendering AdminShell");
  return <AdminShell>{children}</AdminShell>;
}
