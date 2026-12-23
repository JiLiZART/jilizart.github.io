// One Cloudflare Pages project serves both domains: English build at /, Russian build at /_ru.
const RU = "/_ru";

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const inRu = url.pathname === RU || url.pathname.startsWith(RU + "/");

  if (!url.hostname.endsWith(".ru")) {
    // Keep the Russian copy off the English domain (duplicate content).
    return inRu ? new Response("Not found", { status: 404 }) : next();
  }
  if (inRu) return Response.redirect(url.origin + (url.pathname.slice(RU.length) || "/") + url.search, 301);

  url.pathname = RU + url.pathname;
  const res = await env.ASSETS.fetch(new Request(url, request));

  // Asset server redirects (trailing slash) carry the internal prefix; hide it.
  const loc = res.headers.get("location");
  if (!loc || !(loc === RU || loc.startsWith(RU + "/"))) return res;
  const out = new Response(res.body, res);
  // Absolute on our origin: a bare "//host/" remainder would be a protocol-relative open redirect.
  out.headers.set("location", url.origin + (loc.slice(RU.length) || "/"));
  return out;
}
