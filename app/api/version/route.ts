import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Diagnostic marker — proves which commit is actually serving the domain.
export async function GET() {
  return NextResponse.json({
    marker: "VERSION-CHECK-BRAVO-9X4",
    commit: "1ce8fac-dbg-redirect",
    adminSecretKeySet: !!process.env.ADMIN_SECRET_KEY,
    authSecretSet: !!process.env.AUTH_SECRET,
    nodeEnv: process.env.NODE_ENV,
    nextRuntime: process.env.NEXT_RUNTIME ?? "nodejs(default)",
    time: new Date().toISOString(),
  });
}
