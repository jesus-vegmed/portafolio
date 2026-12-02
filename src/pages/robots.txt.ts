import type { APIRoute } from "astro";
import { withBase } from "../utils/site";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("Configure site in astro.config.mjs to generate robots.txt.");

  const sitemapUrl = new URL(withBase("sitemap-index.xml"), site);
  const body = `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl.href}\n`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
