import { buildLlmsTxt } from "@/lib/llms";

// Generated from the live plan catalogue so AI assistants always see current prices.
export const revalidate = 300;

export async function GET() {
  return new Response(await buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
