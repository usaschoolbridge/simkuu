import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Read-only diagnostic: fetch /admin server-side (redirects readable here, unlike
// browser opaqueredirect) and report exactly who emits the redirect.
export async function GET() {
  const base = "https://simkuu.com";
  const probe = async (path: string) => {
    const r = await fetch(base + path, { redirect: "manual", cache: "no-store" });
    return {
      path,
      status: r.status,
      location: r.headers.get("location"),
      xMatchedPath: r.headers.get("x-matched-path"),
      xVercelCache: r.headers.get("x-vercel-cache"),
      age: r.headers.get("age"),
      server: r.headers.get("server"),
      cacheControl: r.headers.get("cache-control"),
    };
  };
  return NextResponse.json({
    marker: "TRACE-CHARLIE-3K8",
    admin: await probe("/admin"),
    adminOrders: await probe("/admin/orders"),
    adminLogin: await probe("/admin-login"),
    tmobileRedirectControl: await probe("/tmobile"),
  });
}
