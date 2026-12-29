import { siteConfig } from "@/config/site";

export function GET(request: Request) {
  const base = siteConfig.siteUrl || new URL(request.url).origin;
  const pageUrl = new URL("/", base).toString();
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${pageUrl}</loc></url>`,
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
