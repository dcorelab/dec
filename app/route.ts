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
      :root[data-theme="dark"]{color-scheme:dark;--bg:#05070D;--bg2:#0B1120;--surf:#111827;--tx:#FFFFFF;--tx2:#CBD5E1;--line:rgba(139,92,246,.2);--glass:rgba(11,17,32,.88)}
      :root[data-theme="light"]{color-scheme:light;--bg:#FDFBFF;--bg2:#F1ECFF;--bg3:#E8F1FF;--surf:#FFFFFF;--tx:#090D16;--tx2:#475569;--line:#E1D9F5;--glass:rgba(255,255,255,.92)}
      body{background:var(--bg);color:var(--tx)}
      .logo{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}
      .logo img{display:block;width:40px;height:40px;object-fit:contain;border-radius:8px}
      :root[data-theme="light"] header .logo img{filter:brightness(.35)}
      .brand-footer{display:inline-flex;align-items:center;gap:12px;margin-bottom:24px;color:var(--tx);font:700 20px/1.2 Manrope,system-ui,sans-serif}
      .brand-footer img{display:block;width:48px;height:48px;object-fit:contain;border-radius:10px}
      .wm img{display:block;width:clamp(140px,20vw,240px);height:auto;opacity:.16}
      @media(max-width:600px){.logo img{width:36px;height:36px}.brand-footer img{width:42px;height:42px}}
    </style>`;
  const html = source
    .replace("</head>", `${branding}\n</head>`)
    .replace(
      '<a class="logo" href="#home" aria-label="Dcore Lab home">Dcore<i>Lab</i></a>',
      '<a class="logo" href="#home" aria-label="Dcore Lab home"><img src="/assets/logo.png" alt=""><span>Dcore<i>Lab</i></span></a>',
    )
    .replace(
      '<div class="wm" aria-hidden="true">Dcore Lab</div>',
      '<div class="wm" aria-hidden="true"><img src="/assets/logo.png" alt=""></div>',
    )
    .replace(
      '<footer><div class="wrap">',
      '<footer><div class="wrap"><a class="brand-footer" href="#home" aria-label="Dcore Lab home"><img src="/assets/logo.png" alt=""><span>Dcore Lab</span></a>',
    );

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
