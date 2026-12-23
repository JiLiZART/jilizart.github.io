import type { APIRoute } from "astro";

// shortcut: hand-kept list, /blog left out while it is hidden from the nav; switch to @astrojs/sitemap once the blog is public.
const PATHS = ["/", "/support/", "/color/", "/base64/"];

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      PATHS.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>\n`).join("") +
      `</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
