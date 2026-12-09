import rss from '@astrojs/rss';
import { getPosts } from '../utils/posts';
import { excerpt } from '../utils/excerpt';
import { SITE_TITLE, SITE_DESCRIPTION, SHOW_TAGS } from '../consts';

export async function GET(context) {
  const posts = await getPosts();

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      // A short summary feed readers show under the title, the same text as
      // the post's link previews
      description: post.data.description ?? excerpt(post.body),
      link: `/blog/${post.id}/`,
      // Feed readers can show tags as categories
      categories: SHOW_TAGS ? post.data.tags : [],
    })),
  });
}
