import { buildLlmsFullTxt } from "@/lib/llms";

// Full text of guides, FAQs and blog posts for AI assistants.
export const revalidate = 300;

export async function GET() {
  return new Response(await buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
