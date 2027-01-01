# MCSheng's Profile

My personal homepage and handwritten blog, built with HTML + CSS + JavaScript plus a small Markdown build script, deployed via Cloudflare Workers Static Assets, and connected to a custom domain.

- 🌐 Live Site (Recommended): https://mcsheng.dpdns.org
- ☁ Workers URL: https://ownweb.mcsheng.workers.dev
- 🐱 GitHub Pages URL: https://mcsheng-1.github.io/OwnWeb
- 📦 Repository: https://github.com/MCSheng-1/OwnWeb

## Design

The visual framework is adapted from [lailai.one](https://github.com/lailai0916/lailai0916.github.io) under the MIT License. It uses a quiet, centered bento grid, a frosted navigation bar, color-coded shortcut cards, and a shared light/dark card language.

Only the design framework was reused. All profile content, the `cppGame` project, links, copy, and MCSheng's own Gravatar avatar are this site's own. Attribution and full third-party license texts are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and `LICENSES/`.

The avatar is stored locally from the Gravatar associated with `a1226_16@qq.com`.

## Features

- Light / dark appearance, following the system by default and saving an explicit choice
- English / Simplified Chinese toggle with saved preference
- Responsive bento home, typewriter identity line, and live UTC+08:00 clock
- Card-linked About and Works sections below the home screen, with profiles grouped under Where to Find Me
- Local blog with 23 Markdown posts, rendered to static HTML at build time
- Paginated blog list with at most 10 posts per page and lailai.one-style numbered controls
- KaTeX math with both display and inline formulas, pre-rendered into accessible HTML and MathML
- Traffic-light code windows, a copy button, and Atom One Light / One Dark Pro syntax themes
- Self-hosted Inter font, Gravatar avatar, and local SVG icon sprite, with no external image requests
- Keyboard-friendly navigation, reduced-motion support, and a skip link

## Blog

All 23 source Markdown files are copied unchanged into `blog/posts/`. The generated pages are `blog/index.html`, additional list pages under `blog/page/` (at most 10 posts per page), and one `blog/<id>.html` page per post.

The builder uses remark/rehype, KaTeX, rehype-pretty-code, and Shiki. It is a local development step only: the deployed site is plain static HTML and does not need Node.js at runtime.

```powershell
npm ci
npm run blog:build
```

Edit or add Markdown in `blog/posts/` (the filename must end in a unique numeric `.id.md` suffix), then run the builder. The build fails if KaTeX cannot parse a formula or if a code block is not accounted for.

## Project layout

- `index.html` — semantic single-page homepage
- `assets/css/site.css` — page styles, responsive layout, and theme overrides
- `assets/css/blog.css` — blog index, article typography, math, and code-window styles
- `assets/js/site.js` — shared language/appearance controls plus homepage and copy-button interactions
- `assets/vendor/laikit/theme.css` — MIT-licensed theme tokens from `@lailai0916/ui`
- `assets/vendor/katex/` — KaTeX stylesheet and local fonts
- `assets/fonts/`, `assets/icons.svg`, `assets/img/` — local fonts, icons, and the Gravatar avatar
- `blog/posts/` — original Markdown sources; `blog/*.html` and `blog/page/*.html` — generated blog pages
- `scripts/build-blog.mjs` — static blog generator
- `package.json`, `package-lock.json` — pinned build dependencies
- `THIRD_PARTY_NOTICES.md`, `LICENSES/` — attribution and license texts
- `wrangler.jsonc` — Cloudflare Workers static asset configuration

## Deployment

No build step is required at deployment time. Commit the generated files under `blog/`; Cloudflare Workers serves the repository root as static assets and automatically redeploys when the GitHub repository is updated.
