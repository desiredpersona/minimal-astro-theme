// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// The sitemap is written after the pages are built, so it can read each
// page's finished HTML in dist/ and use the tags BaseLayout.astro put in
// its <head>. Returns '' for a page that has no HTML file.
function builtPage(url) {
  const file = new URL(`./dist${new URL(url).pathname}index.html`, import.meta.url);
  try {
    return readFileSync(file, 'utf8');
  } catch {
    return '';
  }
}

// The value of a <meta property="..."> tag in a page's HTML
function metaProperty(html, property) {
  return html.match(new RegExp(`<meta property="${property}" content="([^"]+)"`))?.[1];
}

// https://astro.build/config
export default defineConfig({
  // Change this to your deployed URL. It is used for the RSS feed and sitemap.
  site: 'https://example.com',
  integrations: [
    sitemap({
      serialize(item) {
        const html = builtPage(item.url);
        // Leave out pages that search engines are asked to skip (see `noindex`
        // in BaseLayout.astro)
        if (html.includes('<meta name="robots" content="noindex')) return undefined;
        // Give each post its `updated` date, or its publish date if it has none,
        // so search engines know when to read it again
        const date =
          metaProperty(html, 'article:modified_time') ??
          metaProperty(html, 'article:published_time');
        if (date) item.lastmod = date;
        return item;
      },
    }),
  ],
  // Post images get several sizes so phones download small versions
  image: {
    layout: 'constrained',
  },
  markdown: {
    // Light syntax-highlighting theme so code reads well on the site's
    // light grey code background (see --code-bg in global.css).
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
