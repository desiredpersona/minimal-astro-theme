---
title: Hello, world
date: 2026-08-01
updated: 2026-10-18
tags: [guide, markdown]
---

Welcome to your new blog. This post is two things at once: a short tutorial on using this theme, and a reference showing every markdown feature the theme knows how to render. Keep it around while you're learning, then delete it.

## Part 1: Using this theme

### Start the dev server

Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

Then open [http://localhost:4321](http://localhost:4321). The site rebuilds instantly whenever you save a file.

When you're ready to publish, `npm run build` writes the finished site to the `dist/` folder as plain HTML, and `npm run preview` lets you check that output locally.

### Make it yours

All the personal details live in one file, `src/consts.js`:

```js
export const SITE_TITLE = 'Minimal Astro Theme';
export const SITE_DESCRIPTION = 'A minimal blog built with Astro.';

export const X_HANDLE = '@yourhandle';
export const X_URL = 'https://x.com/yourhandle';
```

Change the title, description, and footer handle to your own. Setting `X_URL` to an empty string (`''`) hides the footer link entirely.

One more setting lives in `astro.config.mjs`: set `site` to your deployed URL so the RSS feed and sitemap use the right address.

### Switch between US and UK dates

Dates on the homepage and on each post are formatted by a single setting in `src/consts.js`:

```js
export const DATE_LOCALE = 'en-US';
```

| Value     | Renders as         |
| --------- | ------------------ |
| `'en-US'` | August 1st, 2026   |
| `'en-GB'` | 1st August 2026    |

The "st" after the day is an ordinal ending. The theme picks the right one for every day (1st, 2nd, 3rd, 4th, 11th, 22nd…). If you prefer plain numbers ("August 1, 2026"), turn them off in the same file:

```js
export const ORDINAL_DATES = false;
```

Any other locale code works too, for example `'de-DE'` gives "1. August 2026". Ordinal endings only apply to English locales, so other languages always get their usual format. The date at the top of this post follows whatever you choose.

### Reading time

Next to each date you'll see an estimate like "3 min read", worked out from the post's word count. If you'd rather not show it, turn it off in `src/consts.js`:

```js
export const SHOW_READING_TIME = false;
```

To change the wording, edit `READING_TIME_FORMAT` in the same file. `{minutes}` is replaced by the number, so this gives "3 minute read":

```js
export const READING_TIME_FORMAT = '{minutes} minute read';
```

### Write a post

Every markdown file in `src/content/blog/` becomes a post, and the filename becomes the URL. The full steps are in [How to add a post](/blog/how-to-add-a-post/). The one trick worth knowing right away: add `draft: true` to a post's frontmatter and it disappears from the site until you remove it.

### Updated dates

Fixed a mistake or added a new section to an old post? Add an `updated` date to its frontmatter, next to the original `date`:

```yaml
---
title: My great idea
date: 2026-08-17
updated: 2026-09-03
---
```

The post then shows both dates, like the top of this post does. The homepage keeps listing posts by their original publish date, so an edit doesn't push an old post back to the top. The updated date also goes into the sitemap and the post's hidden `<meta>` tags, so search engines know the page has changed and should be read again.

If the updated date comes before the publish date, the dev server shows an error so you can fix the typo.

### Tags

Group related posts by adding tags to their frontmatter:

```yaml
---
title: My great idea
date: 2026-08-17
tags: [astro, css]
---
```

Each post's tags appear as small links at the end of the post (scroll to the bottom of this one to see them). Every tag gets its own page listing its posts, like [/tags/guide/](/tags/guide/), and [/tags/](/tags/) lists every tag with how many posts it has. To link to that list from your navigation, add `{ label: 'Tags', href: '/tags/' }` to `NAV_LINKS`.

A few details are handled for you:

- **Spelling:** tags that differ only in capitals or spacing share one page, so "Web Dev" and "web dev" both go to `/tags/web-dev/`.
- **Search engines:** a tag page with only one post asks search engines not to list it, and is left out of the sitemap. A page that just links to one post looks thin to search engines, and lots of them can count against the whole site. Once a second post uses the tag, the page is listed normally. You can change the number in `src/utils/tags.js`.
- **Feeds:** tags are included in the RSS feed, where feed readers show them as categories.

Don't want tags at all? Set `SHOW_TAGS = false` in `src/consts.js`.

### Navigation links

The links at the top of every post, above the title, come from a list in `src/consts.js`:

```js
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
];
```

Each entry is a label and an address. Add a line to add a link, delete one to remove it, or reorder them to change their order. Links can point to pages on your site (`'/about/'`) or anywhere else (`'https://github.com/you'`). Set it to `[]` to hide the navigation completely. The homepage doesn't show these links, so the post list stays clean.

### Excerpts on the homepage

The homepage can show a short summary under each post title. It uses the post's `description` frontmatter if you've written one, and otherwise the post's first paragraph. Turn it on or off in `src/consts.js`:

```js
export const SHOW_EXCERPTS = true;
```

Set it to `false` for a bare list of titles.

### Sharing on X

When someone shares a link to your site on X (or Facebook, LinkedIn, iMessage, Slack…), the theme provides everything needed for a rich preview card: the page title, a description, and an image. This works automatically for every page, but two things are worth setting up:

1. **Set your real URL** as `site` in `astro.config.mjs`. Social networks need absolute links to fetch the image, so previews won't work until this points at your live domain.
2. **Replace `public/og-image.png`** with your own 1200×630 image. It's the picture shown for the homepage and for any post that doesn't have its own.

Each post can customise its card with two optional frontmatter fields:

```yaml
---
title: My great idea
date: 2026-08-17
description: A one-sentence summary shown in the preview.
image: /my-great-idea.png
---
```

If you leave `description` out, the first paragraph of the post is used. The `image` is a file in `public/`. Your `X_HANDLE` from `src/consts.js` is credited on the card as well.

#### How it works

There's no JavaScript or API involved. When you post a link, X's server fetches the page and reads a handful of invisible `<meta>` tags in its `<head>`. The theme's layout file, `src/layouts/BaseLayout.astro`, writes those tags on every page. Right-click this page, choose "View page source", and you'll find them near the top:

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@yourhandle" />
<meta name="twitter:title" content="Hello, world" />
<meta name="twitter:description" content="Welcome to your new blog. This post is two things at once…" />
<meta name="twitter:image" content="https://example.com/og-image.png" />
```

Each tag maps to one part of the card: `twitter:card` picks the layout (a large image above the text), `twitter:title` and `twitter:description` are the words, `twitter:image` is the picture, and `twitter:site` is the handle credited underneath. A second set of tags starting with `og:` (Open Graph) carries the same information in the format that Facebook, LinkedIn, iMessage and Slack read, so one page works everywhere.

The values come from three places, in order of priority:

1. The post's own frontmatter (`description`, `image`), if set.
2. Otherwise, worked out from the post: the title from `title`, the description from the first paragraph.
3. Otherwise, the site-wide defaults in `src/consts.js` (`SITE_TITLE`, `SITE_DESCRIPTION`, `SOCIAL_IMAGE`).

Notice the image address is a full URL, not just `/og-image.png`. X fetches the picture from its own servers, so a relative path would be meaningless to it; that's why `site` in `astro.config.mjs` has to be your real domain.

### Change the look

The entire design is one small file, `src/styles/global.css`. The colours are variables at the top of that file, so most changes are one line:

```css
:root {
  --text: #000000;
  --muted: #737373;
  --line: #e5e5e5;
  --code-bg: #f5f5f5;
  --link: #0e65f3;
}
```

Links inside posts are blue and always underlined, so they're easy to spot on a phone where there's no hover. When you point at one, it turns a darker blue. Change `--link` to recolour them everywhere at once.

If you change a text colour, keep it dark enough to read: check it against white with a free contrast checker and aim for at least 4.5:1. All the theme's text colours meet that.

Code blocks are coloured by a syntax theme set in `astro.config.mjs` under `shikiConfig.theme`. It's `github-light` by default; any [Shiki theme](https://shiki.style/themes) works.

### Comment your CSS freely

Feel free to write comments and leave blank lines in `global.css` to keep it readable. None of it reaches your visitors. When you run `npm run dev`, Astro serves the file exactly as you wrote it so you can read and debug it in the browser. When you run `npm run build`, Astro automatically minifies it: comments are stripped, whitespace is removed, and values are shortened (`#ffffff` becomes `#fff`). Because the result is so small, it's inlined straight into each page's `<head>`, so the browser never makes a separate request for it.

For this theme, that turns a 6.5 KB readable source file into about 4 KB of minified CSS, which most hosts compress to roughly 1.3 KB over the wire. There's nothing to configure; it happens on every build.

## Part 2: Markdown reference

Everything below is written in plain markdown. Open this file in `src/content/blog/hello-world/index.md` to see the source side by side with the result.

### Text

Regular paragraphs are just lines of text separated by a blank line. You can make text **bold** with two asterisks, *italic* with one, ~~strikethrough~~ with two tildes, and `inline code` with backticks. Links look like [this](https://docs.astro.build) and are written as `[text](url)`.

### Headings

This section's title is an `###` heading; the "Part 2" title above is `##`. Use `##` for major sections and `###` for the parts within them. The post title itself comes from the frontmatter, so you never need a `#` heading in the body.

### Lists

An unordered list uses dashes:

- Write a post
- Save the file
- The site rebuilds instantly

An ordered list uses numbers:

1. Create a file in `src/content/blog/`
2. Add frontmatter at the top
3. Write in markdown below it

Lists can nest by indenting two spaces:

- Fruit
  - Apples
  - Pears
- Vegetables
  - Carrots

Task lists are written as `- [x]` for done and `- [ ]` for not yet:

- [x] Install the theme
- [x] Read this post
- [ ] Write something of your own

### Quotes

> Blockquotes start each line with a `>`. They're good for quoting other people, or your past self.
>
> A blank `>` line separates paragraphs inside the quote.

### Code

Fenced code blocks start and end with three backticks. Put the language name after the opening backticks to get syntax highlighting:

```js
function greet(name) {
  return `Hello, ${name}!`;
}
```

```yaml
title: My great idea
date: 2026-08-17
draft: true
```

To show a change, use `diff` as the language and start each line with `+` for added, `-` for removed, or a space for unchanged:

```diff
 export const SITE_TITLE = 'Minimal Astro Theme';
-export const DATE_LOCALE = 'en-US';
+export const DATE_LOCALE = 'en-GB';
```

### Tables

Tables are drawn with pipes and a row of dashes under the header:

| Command           | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the dev server                |
| `npm run build`   | Build the site into `dist/`         |
| `npm run preview` | Preview the built site locally      |

### Images

Images are written as `![alt text](path)`. The alt text in square brackets describes the image for screen readers and shows if the image fails to load.

![A soft grey circle above rolling grey hills](./sample-photo.jpg)

Where you keep an image decides what happens to it.

**Next to your post: best for photos.** Give the post its own folder, put the image beside it, and refer to it with `./` at the start. This post is set up that way:

```
src/content/blog/hello-world/
├── index.md          ← this post
└── sample-photo.jpg  ← written as ![…](./sample-photo.jpg)
```

When you build the site, Astro optimises every image kept like this:

- **Smaller files.** Photos are converted to WebP. This one goes from a 17 KB JPEG to a 6.5 KB WebP, and the saving on real phone photos is usually much bigger.
- **The right size for each screen.** Astro makes several widths, from 640px up to the original, and each reader's browser downloads the one that fits their screen. That's the `image` setting in `astro.config.mjs`.
- **No jumping.** The image's width and height are written into the page, so the browser saves the right amount of space before the image arrives and the text doesn't shift.
- **Loads only when needed.** Images further down the page aren't downloaded until the reader scrolls near them.

A post in a folder keeps the same address as a single file: `hello-world/index.md` is still `/blog/hello-world/`. Short posts without images can stay as single `.md` files, like `how-to-add-a-post.md`.

**In `public/`: files used exactly as they are.** Anything in `public/` is copied to your site unchanged, and you refer to it from the root with a leading slash, like `/favicon.svg`. Use it for files that shouldn't be changed: SVG drawings, animated GIFs, and the `og-image.png` share image.

### Horizontal rules

Three dashes on their own line draw a divider:

---

### Footnotes

You can add a footnote with `[^1]` in the text and a matching `[^1]: ...` line anywhere in the file.[^1] The footnotes are collected at the end of the post automatically.

That's every feature this theme styles. Delete this post and `how-to-add-a-post.md` whenever you're ready to make the blog your own.

[^1]: Like this. Click the arrow to jump back to where you were.
