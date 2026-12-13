import lightningcss from "@lumeland/plugin-lightningcss";
import basePath from "@lumeland/plugin-base-path";
import slugifyUrls from "@lumeland/plugin-slugify-urls";
import resolveUrls from "@lumeland/plugin-resolve-urls";
import metas from "@lumeland/plugin-metas";
import date, { Options as DateOptions } from "@lumeland/plugin-date";
import readingInfo from "@lumeland/plugin-reading-info";
import prism, { Options as PrismOptions } from "@lumeland/plugin-prism";
import terser from "@lumeland/plugin-terser";
import robots from "@lumeland/plugin-robots";
import sitemap, { Options as SitemapOptions } from "@lumeland/plugin-sitemap";
import feed, { Options as FeedOptions } from "@lumeland/plugin-feed";
import pagefind, { Options as PagefindOptions } from "@lumeland/plugin-pagefind";
import favicon, { Options as FaviconOptions } from "@lumeland/plugin-favicon";
import toc from "@lumeland/plugin-toc";
import footnotes from "@lumeland/plugin-markdown-footnotes";
import { merge } from "@lumeland/core/utils/object.ts";
import callouts from "./callouts.ts";
import imageLinks from "./image_links.ts";

export interface Options {
  /**
   * The language dates are formatted in, and the locale of the human-readable
   * date strings. Defaults to "en"; it does not change `lang` for the pages
   * themselves, which lives in _data.yml.
   */
  lang?: string;
  prism?: Partial<PrismOptions>;
  date?: Partial<DateOptions>;
  pagefind?: Partial<PagefindOptions>;
  feed?: Partial<FeedOptions>;
  sitemap?: Partial<SitemapOptions>;
  favicon?: Partial<FaviconOptions>;
}

export const defaults: Options = {
  feed: {
    output: ["/feed.xml", "/feed.json"],
    query: "type=post",
    limit: 20,
    info: {
      title: "=metas.site",
      description: "=metas.description",
      lang: "=metas.lang",
    },
    items: {
      title: "=title",
    },
  },
  pagefind: {
    // The design system owns the search surface, not Pagefind's own component
    // CSS, so the component UI assets are emitted as standalone files and
    // themed from css/blog.css via the `--pf-*` custom properties. They are
    // only referenced by the archive page (see archive.vto).
    componentUI: {
      cssFile: "/pagefind-ui.css",
      jsFile: "/pagefind-ui.js",
    },
  },
  favicon: {
    input: "assets/favicon.svg",
  },
};

/**
 * Reduce a markdown fragment to a single plain line, for meta descriptions.
 *
 * Deliberately conservative: it removes the syntax rather than trying to parse
 * it, so an unusual document loses its formatting but never its meaning. The
 * cut is at a word boundary because the metas plugin truncates at 155
 * characters anyway — cutting mid-word here would only make that worse.
 */
function plainText(source: string): string {
  const text = source
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/^\s{0,3}([-*+]|\d+\.)\s+/gm, "")
    .replace(/(\*\*|__|\*|_)/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return text.length > 155
    ? `${text.slice(0,152).replace(/\s\S*$/, "")}…`
    : text;
}

/** Configure the site */
export default function (userOptions?: Options) {
  const options = merge(defaults, userOptions);

  return (site: Lume.Site) => {
    // Dates are formatted in this language, in UTC. See the preprocess hook.
    const lang = options.lang ?? "en";

    // ::: blocks in markdown become callouts — see callouts.ts. Registered
    // before the plugin chain so the markdown-it plugin list reads in the order
    // it is assembled.
    site.hooks.addMarkdownItPlugin(callouts());
    // Images in markdown link to themselves at full size — see image_links.ts.
    // Registered second so it wraps whatever the image renderer already emits,
    // and before the content plugins get a say.
    site.hooks.addMarkdownItPlugin(imageLinks());

    site
      .use(terser())
      // The font provenance note is repository documentation, not a page. Left
      // alone, Lume renders it into /assets/fonts/license/ and the sitemap
      // invites a crawl of a document that was never meant to be read there.
      .ignore("assets/fonts/LICENSE.md")
      .use(lightningcss())
      .use(basePath())
      .use(resolveUrls())
      .use(slugifyUrls())
      .use(metas())
      .use(date(options.date))
      .use(readingInfo())
      // The heading ids are what the table of contents and the scrollspy link
      // to. The visible anchor link inside each heading is switched off: this
      // design does not make headings clickable, and a wrapped anchor turns
      // every h2 into an underlined accent-coloured link. In Lume 4 the toc
      // plugin scans the rendered HTML for a `[toc]` element (see post.vto)
      // instead of filling page data, so `hasToc` is computed here so the
      // layout can still decide whether to reserve the rail.
      .use(toc({ anchor: false }))
      .use(footnotes())
      .use(prism(options.prism))
      .use(pagefind(options.pagefind))
      .use(sitemap(options.sitemap))
      .use(robots())
      .use(feed(options.feed))
      .use(favicon(options.favicon))
      .add("style.css")
      .add("assets")
      .add("js")
      .mergeKey("extra_head", "stringArray")
      .preprocess([".md"], (pages) => {
        for (const page of pages) {
          const body = page.data.content as string;

          // <!-- more --> marks the end of the teaser used on the homepage and
          // in the feeds. Falling back to the whole body is deliberate: a post
          // without the marker should still have a usable excerpt. The marker
          // itself is stripped from the content — left in place it renders as a
          // stray HTML comment in the middle of the post, which is exactly the
          // kind of thing that survives to production.
          const [excerpt] = body.split(/<!--\s*more\s*-->/i);
          page.data.excerpt ??= excerpt;
          page.data.content = body.replace(/<!--\s*more\s*-->/i, "");

          // Posts carry a description into the meta tags and the feeds. The
          // standfirst is the intended source; the opening paragraph is the
          // fallback so a post without one is still described by something it
          // actually says.
          if (page.data.type === "post") {
            page.data.description ??= plainText(
              page.data.subtitle || page.data.excerpt,
            );
          }

          // Whether the rendered page will grow a table of contents. The toc
          // plugin itself only fills the `[toc]` element after the page is
          // rendered, so the layout cannot read an already-built toc; this
          // boolean is how a post without headings collapses back to a single
          // column. Code fences are stripped first so a "##" inside a sample
          // never manufactures a rail.
          const prose = body.replace(
            /```[\s\S]*?```|~~~[\s\S]*?~~~/g,
            "",
          );
          page.data.hasToc = /^#{2,6}\s/m.test(prose);

          // Dates are rendered in UTC, here, at build time.
          //
          // A front matter date of 2026-06-18 parses to midnight UTC, and a
          // formatter running in any timezone west of Greenwich renders it as
          // the 17th. That is a build-machine artefact, not a fact about the
          // post, so the three strings the templates actually use are computed
          // once with an explicit zone instead of at render time.
          if (page.data.date) {
            const when = new Date(page.data.date);
            page.data.dateISO = when.toISOString();
            page.data.dateShort = when.toISOString().slice(0, 10);
            page.data.dateHuman = new Intl.DateTimeFormat(lang, {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            }).format(when);
          }
        }
      });

    // Mastodon / Bluesky comment embeds. The module is always built, but
    // js/main.js only imports it on a page that actually renders a
    // <mastodon-comments> element, so a post without comments — and every page
    // that is not a post — makes no request to any third party at all.
    // (`remoteFile` was folded into `remote` in Lume 4.)
    site.remote(
      "/js/comments.js",
      "https://cdn.jsdelivr.net/npm/@oom/mastodon-comments@0.3.2/src/comments.js",
    );
  };
}
