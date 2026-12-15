# Minimal Astro Theme

A minimal, beginner-friendly blog template built with [Astro](https://astro.build). One centered column, system fonts, zero client-side JavaScript, and markdown posts.

![The theme's homepage: the site title centered above a list of posts, each with its date, reading time, title and a short excerpt](.github/screenshot.png)

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:4321 — that's your site.

## Make it yours

1. **Edit [`src/consts.js`](src/consts.js)** — set your site title, description, and footer links. This is the only file you need to change.
2. **Edit `site` in [`astro.config.mjs`](astro.config.mjs)** — set your deployed URL (used by the RSS feed and sitemap).
3. **Read the "Hello, world" post** on the running site — it's a built-in tutorial for the theme and a reference for every markdown feature. Delete the sample posts in `src/content/blog/` when you're ready to write your own.

## Options

All in [`src/consts.js`](src/consts.js):

| Setting | Default | What it does |
| --- | --- | --- |
| `DATE_LOCALE` | `'en-US'` | Date format: `'en-US'` → "August 1st, 2026", `'en-GB'` → "1st August 2026" |
| `ORDINAL_DATES` | `true` | Add "st", "nd", "rd" or "th" to the day; `false` gives "August 1, 2026" |
| `SHOW_READING_TIME` | `true` | Show "3 min read" next to each post's date |
| `READING_TIME_FORMAT` | `'{minutes} min read'` | Wording of the reading time; `{minutes}` is replaced by the number, e.g. `'{minutes} minute read'` |
| `SHOW_EXCERPTS` | `true` | Show a short summary under each title on the homepage |
| `SHOW_TAGS` | `true` | Show tags on posts and build tag pages at `/tags/`; `false` turns tags off |
| `SOCIAL_IMAGE` | `'/og-image.png'` | Default image for X / social link previews |
| `NAV_LINKS` | `[{ label: 'Home', href: '/' }]` | Links above the title on post pages; `[]` hides them |

## Writing posts

Create a markdown file in `src/content/blog/`. The filename becomes the URL (`my-post.md` → `/blog/my-post/`), and folders become part of it (`2026/my-post.md` → `/blog/2026/my-post/`):

```markdown
---
title: My first post
date: 2026-08-17
---

Post content goes here, in markdown.
```

**Posts with images:** give the post its own folder (`my-post/index.md`, still served at `/blog/my-post/`) and put images beside it, referenced as `![alt](./photo.jpg)`. Astro then converts them to WebP, makes sizes for different screens, and lazy-loads them. Images in `public/` are served unchanged.

Optional frontmatter:

| Field | What it does |
| --- | --- |
| `draft: true` | Hides the post from the site entirely |
| `updated: 2026-09-03` | Shows "Updated" with this date next to the publish date, and uses it in the sitemap |
| `tags: [astro, css]` | Tags linked at the end of the post, each with its own page at `/tags/<tag>/` |
| `description: ...` | Text for X/social link previews (defaults to the first paragraph) |
| `image: /file.png` | Preview image for X/social cards, a file in `public/` (defaults to `og-image.png`) |
| `imageAlt: ...` | Alt text for that image (defaults to the post title) |

## Project structure

```
src/
├── consts.js              # your name, title, footer links — edit this first
├── content.config.ts      # frontmatter schema for posts
├── content/blog/          # your posts live here (markdown, plus a folder per post with images)
├── styles/global.css      # the entire design, one small CSS file
├── layouts/
│   └── BaseLayout.astro   # <head>, page column, footer
├── components/
│   ├── Nav.astro          # the links above the title on post and tag pages
│   └── PostList.astro     # the date + title list on the homepage and tag pages
├── utils/                 # small helpers: dates, reading time, excerpts, tags
└── pages/
    ├── index.astro        # homepage
    ├── blog/[...slug].astro  # renders each post
    ├── tags/              # list of all tags, and a page per tag
    ├── rss.xml.js         # RSS feed at /rss.xml
    ├── robots.txt.js      # crawler rules and sitemap link at /robots.txt
    └── 404.astro          # not-found page
```

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/` |
| `npm run preview` | Preview the built site locally |

## Deploy

The build output in `dist/` is plain static files — host it anywhere. Netlify, Vercel, Cloudflare Pages, and GitHub Pages all auto-detect Astro; connect your repo and use the defaults (`npm run build`, publish directory `dist`). See [Astro's deployment guides](https://docs.astro.build/en/guides/deploy/) for step-by-step instructions.
