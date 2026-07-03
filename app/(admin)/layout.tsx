import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { AdminShell } from "@/components/admin/admin-shell";
import { ADMIN_COOKIE_NAME } from "@/lib/admin-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE_NAME)?.value;

  // This layout only gates the *UI shell* — it checks that a session cookie is
  // present so unauthenticated visitors land on /admin-login. The real security
  // boundary is every /api/admin/* route, which independently verifies the
  // signed JWT via requireAdmin(); with no valid token those return 401, so the
  // dashboard can render no data and perform no action. (JWT verification is not
  // done here because `jose`/`jsonwebtoken` verification is unreliable inside
  // Server Components, which previously bounced valid sessions back to login.)
  if (!token) {
    redirect("/admin-login");
  }

  return <AdminShell>{children}</AdminShell>;
}
