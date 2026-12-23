import { test } from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/_middleware.js";

const run = (href, assets = (r) => new Response(new URL(r.url).pathname)) =>
  onRequest({
    request: new Request(href),
    env: { ASSETS: { fetch: async (r) => assets(r) } },
    next: async () => new Response("en"),
  });

test(".dev passes through to the English build", async () => {
  assert.equal(await (await run("https://artkost.dev/blog/")).text(), "en");
});

test(".dev hides the Russian copy", async () => {
  assert.equal((await run("https://artkost.dev/_ru/blog/")).status, 404);
});

test(".ru is served from /_ru, query kept", async () => {
  assert.equal(await (await run("https://artkost.ru/blog/?q=1")).text(), "/_ru/blog/");
  assert.equal(await (await run("https://artkost.ru/_astro/a.css")).text(), "/_ru/_astro/a.css");
});

test(".ru never exposes the /_ru prefix", async () => {
  const direct = await run("https://artkost.ru/_ru/blog/");
  assert.equal(direct.status, 301);
  assert.equal(direct.headers.get("location"), "https://artkost.ru/blog/");

  const slash = await run("https://artkost.ru/blog", () =>
    new Response(null, { status: 308, headers: { location: "/_ru/blog/" } }));
  assert.equal(slash.status, 308);
  assert.equal(slash.headers.get("location"), "https://artkost.ru/blog/");

  const evil = await run("https://artkost.ru//evil.com", () =>
    new Response(null, { status: 308, headers: { location: "/_ru//evil.com/" } }));
  assert.equal(new URL(evil.headers.get("location")).hostname, "artkost.ru");
});
