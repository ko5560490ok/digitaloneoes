export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ CNAME: "CNAME" });

  // URL ของหน้าตาม key และภาษา เช่น ("vision", "en") -> "/en/vision/"
  eleventyConfig.addFilter("pageUrl", (key, lang) => {
    const prefix = lang === "en" ? "/en" : "";
    return key === "home" ? `${prefix}/` : `${prefix}/${key}/`;
  });

  // ชื่อโดเมนจาก URL เช่น "https://www.bis.org/topic/" -> "bis.org" (ใช้ในรายการแหล่งข้อมูล)
  eleventyConfig.addFilter("host", (url) => new URL(url).hostname.replace(/^www\d?\./, ""));

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
