# oliverjash.me

A static Astro site. Use Node 22.12 or newer and pnpm, or enter the Nix dev shell.

    pnpm install
    pnpm dev

Add a Markdown file to `src/content/posts/YYYY/slug.md`. The file path determines its URL. The homepage and full-text RSS feed at `/rss.xml` use the same collection.

    ---
    title: My article
    date: 2026-12-03
    ---

    Article text goes here.

Run `pnpm build` to generate `dist/` and `pnpm preview` to serve the production build.

## Archived TypeScript examples

The routing and type annotations articles contain pre-rendered HTML inside Markdown. Hovering over a symbol shows its saved TypeScript signature. Type queries, diagnostic messages and highlighted lines are included in the HTML. Publishing does not require the original TypeScript toolchain.

The editable Twoslash fences and their dependency lockfiles are in Git at commit `a18fd57`. The routing demos remain under their original `pages/2022/` path so the article's GitHub links keep working.

Earlier URLs for which this repository has no article source are listed in `EXTRA_CONTENT_TODO.md`.
