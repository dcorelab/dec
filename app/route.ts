import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Serve the original, complete site document through Next.js. The existing
 * site uses hash-based page navigation, so serving the unchanged document
 * preserves every page and interaction without introducing visual changes.
 */
export async function GET() {
  const html = await readFile(join(process.cwd(), "index.html"), "utf8");

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
