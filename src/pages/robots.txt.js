// Tells search engines they can crawl the site and where to find the sitemap.
// Generated as an endpoint so the Sitemap URL stays in sync with `site` in
// astro.config.mjs (the robots.txt spec requires an absolute URL).
export function GET(context) {
  const sitemapURL = new URL('sitemap-index.xml', context.site);
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapURL.href}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
