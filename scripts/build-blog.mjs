import fs from "fs";
import path from "path";
import { marked } from "marked";

const postsDir = "blogs";
const outDir = "blog";

fs.mkdirSync(postsDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".md"));

const posts = files.map(file => {
  const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
  const slug = file.replace(/\.md$/, "");

  let title = slug;
  let date = "";
  let body = raw;

  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (m) {
    const front = m[1];
    body = m[2];
    const t = front.match(/title:\s*(.+)/);
    const d = front.match(/date:\s*(.+)/);
    if (t) title = t[1].trim().replace(/^["']|["']$/g, "");
    if (d) date = d[1].trim();
  }

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} - MCSheng</title>
<style>
  body { max-width: 800px; margin: 2rem auto; padding: 0 1rem; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.7; }
  a { color: #0969da; }
  pre { background: #f6f8fa; padding: 1rem; border-radius: 4px; overflow-x: auto; }
  code { background: #f6f8fa; padding: .2em .4em; border-radius: 3px; }
  blockquote { margin: 1rem 0; padding: .25rem 0 .25rem 1rem; border-left: 4px solid #d0d7de; color: #656d76; }
  .back { margin-bottom: 2rem; }
</style>
</head>
<body>
<p class="back"><a href="/blog/">← 返回文章列表</a> · <a href="/">个人主页</a></p>
<h1>${title}</h1>
${date ? `<p style="color:#656d76">${date}</p>` : ""}
<hr>
${marked.parse(body)}
</body>
</html>`;

  fs.writeFileSync(path.join(outDir, `${slug}.html`), html);
  return { slug, title, date };
});

posts.sort((a, b) => (b.date || "").localeCompare(a.date || ""));

const listHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Blog - MCSheng</title>
<style>
  body { max-width: 800px; margin: 2rem auto; padding: 0 1rem; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.7; }
  a { color: #0969da; }
  li { margin: .5rem 0; }
</style>
</head>
<body>
<p><a href="/">← 个人主页</a></p>
<h1>Blog</h1>
<ul>
${posts.map(p => `<li><a href="/blog/${p.slug}">${p.title}</a>${p.date ? ` <span style="color:#656d76">(${p.date})</span>` : ""}</li>`).join("\n")}
</ul>
</body>
</html>`;

fs.writeFileSync(path.join(outDir, "index.html"), listHtml);
console.log(`Built ${posts.length} posts.`);
