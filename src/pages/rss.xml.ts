import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { postsByDate } from '../posts';

export async function GET({ site }: APIContext) {
  const posts = await postsByDate();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: site!,
    items: posts.map(({ id, data, rendered }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      link: '/' + id,
      content: rendered?.html,
    })),
  });
}
