import { siteConfig } from "@/config/site";

export function GET(request: Request) {
  const base = siteConfig.siteUrl || new URL(request.url).origin;
  const sitemapUrl = new URL("/sitemap.xml", base).toString();
  const content = ["User-agent: *", "Allow: /", `Sitemap: ${sitemapUrl}`].join(
    "\n",
  );

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
