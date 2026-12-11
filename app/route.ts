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
      :root[data-theme="dark"]{color-scheme:dark;--bg:#10091D;--bg2:#190C2A;--bg3:#24113D;--surf:#1C1230;--ac:#8B5CF6;--ac2:#A78BFA;--hi:#D8C6FF;--tx:#FFFFFF;--tx2:#E0D6EF;--line:rgba(196,164,255,.2);--glass:rgba(24,13,43,.86)}
      :root[data-theme="light"]{color-scheme:light;--bg:#F1E9FF;--bg2:#E8DBFF;--bg3:#DCCBFA;--surf:#FFFAFF;--ac:#6D28D9;--ac2:#7C3AED;--hi:#6D28D9;--tx:#211438;--tx2:#574A6D;--line:#D6C3F5;--glass:rgba(255,250,255,.92)}
      body{background:radial-gradient(ellipse at 12% 8%,rgba(124,58,237,.22),transparent 38%),radial-gradient(ellipse at 90% 46%,rgba(168,85,247,.16),transparent 34%),var(--bg);background-attachment:fixed;color:var(--tx)}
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
