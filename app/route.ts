import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Serve the complete supplied Dcore Lab design from the repository snapshot.
 * This keeps every section, hash page, style and interaction unchanged.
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
