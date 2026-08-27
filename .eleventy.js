module.exports = function (eleventyConfig) {
  // static passthroughs
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // ISO date helper (YYYY-MM-DD), matching the book prose plainness
  eleventyConfig.addFilter("isoDate", (d) =>
    d ? new Date(d).toISOString().slice(0, 10) : ""
  );

  return {
    dir: { input: "src", includes: "_includes", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
