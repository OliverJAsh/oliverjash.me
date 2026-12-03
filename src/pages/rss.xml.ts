import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { postsByDate } from "../posts";

export async function GET({ site }: APIContext) {
  const posts = await postsByDate();
  return rss({
    title: "Oliver Joseph Ash",
    description: "Writing by Oliver Joseph Ash",
    site: site!,
    items: posts.map(({ id, data, rendered }) => {
      if (!rendered) throw new Error(`Missing rendered article: ${id}`);
      const link = new URL("/" + id, site).href;
      return {
        title: data.title.replaceAll("`", ""),
        pubDate: data.date,
        link,
        // The original Twoslash CSS uses a duplicate diagnostic to reserve space.
        content: rendered.html.replace(/<span class="error-behind" aria-hidden="true">[^<]*<\/span>/g, "").replaceAll('href="#', `href="${link}#`),
      };
    }),
  });
}
