import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Serve the complete supplied Dcore Lab design from the repository snapshot,
 * applying shared branding and accessible theme colors to every page.
 */
export async function GET() {
  const source = await readFile(join(process.cwd(), "index.html"), "utf8");
  const branding = `
    <link rel="icon" type="image/png" href="/assets/logo.png">
    <link rel="apple-touch-icon" href="/assets/logo.png">
    <meta property="og:image" content="https://dcorelab.com/assets/logo.png">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:image" content="https://dcorelab.com/assets/logo.png">
    <style id="dcore-branding">
      :root[data-theme="dark"]{color-scheme:dark;--bg:#111113;--bg2:#1B1B1F;--bg3:#26262B;--surf:#202024;--ac:#9CA3AF;--ac2:#E5E7EB;--hi:#D1D5DB;--tx:#F9FAFB;--tx2:#D1D5DB;--line:rgba(212,212,216,.2);--glass:rgba(24,24,27,.9)}
      :root[data-theme="light"]{color-scheme:light;--bg:#F7F7F5;--bg2:#EEEEED;--bg3:#E5E5E4;--surf:#FFFFFF;--ac:#4B5563;--ac2:#111827;--hi:#374151;--tx:#171717;--tx2:#52525B;--line:#D4D4D8;--glass:rgba(255,255,255,.9)}
      body{background:radial-gradient(ellipse at 12% 8%,rgba(107,114,128,.09),transparent 38%),radial-gradient(ellipse at 90% 46%,rgba(75,85,99,.07),transparent 34%),var(--bg);background-attachment:fixed;color:var(--tx)}
      .logo{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}
      .logo img{display:block;width:40px;height:40px;object-fit:contain;border-radius:8px}
      :root[data-theme="light"] header .logo img{filter:brightness(.35)}
      .wm img{display:block;width:clamp(140px,20vw,240px);height:auto;opacity:.16}
      @media(max-width:600px){.logo img{width:36px;height:36px}}
    </style>`;
  const html = source
    .replace("</head>", `${branding}\n</head>`)
    .replace(
      '<div class="wm" aria-hidden="true">Dcore Lab</div>',
      '<div class="wm" aria-hidden="true"><img src="/assets/logo.png" alt=""></div>',
    );

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
