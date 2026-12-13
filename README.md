# blog.foreshock.io

The Foreshock blog: the design of [foreshock.io](../fs) rebuilt as a Lume blog,
with the reading features of
[theme-simple-blog](https://github.com/lumeland/theme-simple-blog) and the
project skeleton of
[theme-boilerplate](https://github.com/lumeland/theme-boilerplate).

Nothing about the main site's markup was ported. The design system — the tokens,
the type scale, the components, the motion and the accessibility behaviour — was
carried across and rebuilt against Lume's layouts, and the blog functionality
was then implemented on top of it. That ordering is the point: the theme's
components are recognisably the same components, and none of the blog's
structure was inherited from it.

## Quick start

```sh
npm install         # once, and after any dependency change
npm run serve       # dev server + CMS editor on http://localhost:3000
npm run build       # static site in ./_site
```

Requires Node 24 LTS. The CMS editor is served by the dev server at
`http://localhost:3000/admin` (there is no separate command for it in Lume 4).

## Deploying to Cloudflare Workers

The site is deployed as a Workers Static Assets project. Lume builds the static
site into `_site/`, and Wrangler uploads that directory to Cloudflare. Install
the Wrangler dependency once, then authenticate with the Cloudflare account that
owns `blog.foreshock.io`:

```sh
npm install
npx wrangler login
npm run deploy
```

`wrangler.toml` configures the existing `blog.foreshock.io` hostname as a
custom domain. For a local production-like preview:

```sh
npm run preview
```

The deploy command intentionally builds first, so `_site/` is always generated
from the current source rather than relying on checked-in build output.

## What it does

- **Posts** in `src/posts/*.md`, with title, subtitle, author, date, tags,
  reading time and an optional Mastodon/Bluesky comment thread.
- **An archive** at `/archive/`, paginated ten to a page, with full-text search
  (Pagefind) on the first page.
- **Tag pages** at `/archive/<tag>/` and **author pages** at
  `/author/<author>/`, both generated and both paginated.
- **Older/newer post navigation** at the foot of every post, and a table of
  contents rail beside the body of anything long enough to need one.
- **Atom and JSON feeds**, a sitemap, `robots.txt`, favicons, canonical URLs and
  Open Graph / Twitter cards on every page.
- **Markdown extras**: footnotes, Prism highlighting with per-language
  autoloading, images, definition lists, and `::: note` / `::: warning`
  callouts.
- **A design system** with light and dark first-class, a three-state theme
  toggle that remembers, a visible focus ring everywhere, no third-party
  requests of any kind, and a reduced-motion path.

## Writing a post

```markdown
---
title: What a concept actually costs
subtitle: A concept is not a word. It is a population of phrases.
author: Tim Post
date: 2026-02-11
tags: [Concepts, DACE]
comments:
  src: https://example.social/@user/123
---

The first paragraph is the excerpt used on the homepage and in the feeds.

<!-- more -->

Everything after this is the rest of the post.
```

- `subtitle` is the standfirst under the title, and the meta description. Left
  out, the first paragraph is used instead.
- `<!-- more -->` ends the teaser. Leave it out and the whole post is the
  teaser. The marker is stripped from the rendered page.
- `tags` and `author` become their own archive pages automatically.
- `comments` is optional. Without it no third-party script is loaded on the post
  at all — which is the default, and the reason for it.

Dates are formatted in UTC at build time (see `plugins.ts`), so a post dated
`2026-06-18` reads as the 18th everywhere regardless of the build machine's
timezone.

## Layout of the repository

| Path                       | What it is                                                                    |
| -------------------------- | ----------------------------------------------------------------------------- |
| `_config.ts`               | Lume configuration. Sets the site origin used for absolute URLs.              |
| `plugins.ts`               | Every plugin, the feed and Pagefind settings, and the markdown preprocessing. |
| `callouts.ts`              | The `::: name` markdown-it plugin.                                            |
| `mod.ts`                   | The legacy theme entry point (Lume 3's `mod.ts` theme; see “Using this as a theme”). |
| `_cms.ts`                  | Lume CMS configuration for settings, posts and pages.                         |
| `src/_data.yml`            | Site settings: homepage copy, navigation, footer, meta tags.                  |
| `src/_data/i18n.yml`       | Every user-facing string that is not content.                                 |
| `src/_includes/css/`       | The design system, one concern per file.                                      |
| `src/_includes/layouts/`   | `base`, `page`, `post`, `archive`, `archive_result`.                          |
| `src/_includes/templates/` | Post list, post details, pagination, table of contents.                       |
| `src/assets/fonts.css`     | The `@font-face` rules. Loaded separately on purpose.                         |
| `src/js/main.js`           | Theme toggle, nav, reveal, scrollspy, seismograph, comments.                  |
| `test/`                    | A site that consumes this one as a theme, to prove the contract holds.        |

## Notes on the CSS

`src/style.css` is the entry point; Lightning CSS inlines everything it imports
into one `/style.css`, so the import order there _is_ the cascade order. The
`@font-face` rules are the exception: they live in `src/assets/fonts.css`,
served as its own stylesheet, because their relative URLs have to resolve
against the directory the `woff2` files are actually in.

Component CSS never hardcodes a colour. Every colour comes from a token in
`_includes/css/variables.css`, in a light/dark pair, and `--border-ui` exists
separately from `--border` so a control boundary can clear 3:1 without making
the decorative hairlines heavy.

## Using this as a theme

`mod.ts` is the theme entry point from the Lume 3 layout: it hands a consuming
site the data, layouts, templates, stylesheet, fonts, runtime, archive
generators and homepage as remote files. This repo is used as its own theme in
practice, so the file is kept for reference only.

Lume 4 themes are npm packages (`@lumeland/theme-*`) rather than a `mod.ts`
you import, so a consuming site would install this as a package instead. The
`test/` directory is a Deno-era harness for that arrangement and has not been
migrated; it does not participate in the site build.

## Licence

Apache-2.0, like the rest of the project. The bundled fonts are SIL Open Font
License 1.1; see `src/assets/fonts/LICENSE.md`.
