// ชื่อหน้าและคำอธิบายของหัวข้อดึงมาจาก src/_data/site.js เพื่อให้ตรงกับเมนูและการ์ดหน้าแรกเสมอ
const topicOf = (data) => data.site.topics.find((t) => t.key === data.key);

export default {
  lang: "th",
  layout: "topic.njk",
  eleventyComputed: {
    permalink: (data) => (data.key === "home" ? "/" : `/${data.key}/`),
    title: (data) => topicOf(data)?.th.title ?? data.title,
    summary: (data) => topicOf(data)?.th.summary ?? data.summary,
  },
};
