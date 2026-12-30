import rss from '@astrojs/rss';
import { site } from '../config';
import { getPosts } from '../data';

export async function GET(context) {
  return rss({
    title: site.name,
    description: site.tagline,
    site: context.site,
    items: (await getPosts())
      .filter((p) => !p.data.by && !p.data.sample)
      .map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: p.data.url ?? `/blog/${p.id}/` })),
  });
}
