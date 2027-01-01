# MCSheng's Profile

My personal homepage, built with HTML + CSS + JavaScript, deployed via Cloudflare Workers Static Assets, and connected to a custom domain.

- 🌐 Live Site (Recommended): https://mcsheng.dpdns.org
- ☁ Workers URL: https://ownweb.mcsheng.workers.dev
- 🐱 GitHub Pages URL: https://mcsheng-1.github.io/OwnWeb
- 📦 Repository: https://github.com/MCSheng-1/OwnWeb

## Design

The visual framework is adapted from [lailai.one](https://github.com/lailai0916/lailai0916.github.io) under the MIT License. It uses a quiet, centered bento grid, a frosted navigation bar, four color-coded shortcut cards, and a shared light/dark card language.

Only the design framework was reused. All profile content, the `cppGame` project, links, copy, and the blue MCSheng mark are this site's own. Attribution and full third-party license texts are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and `LICENSES/`.

## Features

- Light / dark appearance, following the system by default and saving an explicit choice
- English / Simplified Chinese toggle with saved preference
- Responsive bento home, typewriter identity line, and live UTC+08:00 clock
- Card-linked About, Works, and Coding Profiles sections below the home screen
- Self-hosted Inter font and a local SVG icon sprite, with no external image requests
- Keyboard-friendly navigation, reduced-motion support, and a skip link

## Project layout

- `index.html` — semantic single-page homepage
- `assets/css/site.css` — page styles, responsive layout, and theme overrides
- `assets/js/site.js` — language, appearance, typewriter, clock, and mobile navigation
- `assets/vendor/laikit/theme.css` — MIT-licensed theme tokens from `@lailai0916/ui`
- `assets/fonts/`, `assets/icons.svg`, `assets/img/` — local fonts and artwork
- `THIRD_PARTY_NOTICES.md`, `LICENSES/` — attribution and license texts
- `wrangler.jsonc` — Cloudflare Workers static asset configuration

## Deployment

No build step is required. Cloudflare Workers serves the repository root as static assets and automatically redeploys when the GitHub repository is updated.
