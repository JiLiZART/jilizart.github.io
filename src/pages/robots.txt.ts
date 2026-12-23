import type { APIRoute } from "astro";

// AI retrieval and training crawlers are welcome: the site exists to be found.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", site)}\n`);
