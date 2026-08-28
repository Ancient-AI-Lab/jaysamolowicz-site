const { EleventyHtmlBasePlugin } = require("@11ty/eleventy");

module.exports = function (eleventyConfig) {
  // Rewrites internal href/src to respect pathPrefix (project-pages subpath).
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  // static passthroughs
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // ISO date helper (YYYY-MM-DD), matching the book prose plainness
  eleventyConfig.addFilter("isoDate", (d) =>
    d ? new Date(d).toISOString().slice(0, 10) : ""
  );

  // Retro MM/DD/YY date, for the 1996 easter-egg page
  eleventyConfig.addFilter("retroDate", (d) => {
    if (!d) return "";
    const t = new Date(d);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(t.getMonth() + 1)}/${p(t.getDate())}/${String(t.getFullYear()).slice(2)}`;
  });

  return {
    dir: { input: "src", includes: "_includes", output: "_site" },
    // Preview lives at a GitHub Pages project subpath. At launch on the custom
    // domain (root), set this back to "/" (or pass --pathprefix=/).
    pathPrefix: process.env.PATH_PREFIX || "/jaysamolowicz-site/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
