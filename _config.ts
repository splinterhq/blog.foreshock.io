import lume from "@lumeland/lume";
import lumeCms from "@lumeland/plugin-cms";
import cms from "./_cms.ts";
import plugins from "./plugins.ts";

// Prism language grammars. Lume 4's prism plugin no longer autoloads a grammar
// on demand (the old `autoloadLanguages` option is gone), so every language a
// code fence names is loaded here, before the build. `bash` covers the `sh` and
// `shell` fence aliases the posts use.
import "prismjs";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-lua.js";

const site = lume({
  src: "./src",

  // The origin every absolute URL is built from: canonical links, the feeds,
  // the sitemap and og:image. Override it for a preview deployment:
  //   npm run build -- --location https://staging.example.com
  location: new URL("https://blog.foreshock.io/"),
});

site.use(plugins());
site.use(lumeCms({ cms }));

export default site;
