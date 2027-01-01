# Third-Party Notices and Attribution

This site is MCSheng's personal homepage. Its visual framework was adapted from
[lailai.one](https://lailai.one), with MCSheng's own content and branding.

Only the design framework and code were reused. Apart from the attribution required by the
licenses, the reference author's personal profile, biography, personal links, contests,
notes, projects, works, logo, avatar, mascot, and other content are not included in this
site. The reference repository's written content is offered under CC BY 4.0 in
`LICENSE-docs`; none of that written content is reproduced here.

## Design and code

### lailai0916/lailai0916.github.io

- Source: <https://github.com/lailai0916/lailai0916.github.io>
- Reviewed revision: `faf7edc46b7779d50044cf12cdb956923fc1d925` (2026-12-26)
- License: MIT
- Copyright: © 2025 lailai0916
- License copy: [LICENSES/LAILAI0916-MIT.txt](LICENSES/LAILAI0916-MIT.txt)

The following design elements and implementation details were adapted or reused:

- the bento-grid home layout and its responsive breakpoints;
- the frosted navigation bar, card hierarchy, badge treatment, accent colors, and typography scale;
- the typewriter identity interaction and the idea of a live local-time row;
- the `@lailai0916/ui` design-system integration and theme tokens.

Except for the unmodified theme stylesheet listed below, the page implementation was
rewritten for plain HTML, CSS, and JavaScript. MCSheng's content mapping, section layout,
responsive mobile menu, language handling, and custom illustration are site-specific
additions.

### @lailai0916/ui

- Package: `@lailai0916/ui` version `0.3.23`
- Source: <https://github.com/lailai0916/ui>
- License: MIT
- Copyright: © 2025 lailai0916
- License copy: [LICENSES/LAILAI0916-UI-MIT.txt](LICENSES/LAILAI0916-UI-MIT.txt)
- File included unchanged: [`assets/vendor/laikit/theme.css`](assets/vendor/laikit/theme.css)

The theme stylesheet supplies the light and dark design tokens used by the page. It is
distributed under the MIT License together with its copyright and permission notice.

## Fonts

### Inter

- Source: <https://github.com/rsms/inter>, distributed through
  [`@fontsource/inter`](https://www.npmjs.com/package/@fontsource/inter) version `5.3.2`
- Files: Latin-subset WOFF2 files in [`assets/fonts/`](assets/fonts/), weights 400–800
- License: SIL Open Font License, Version 1.1
- Copyright: © 2016 The Inter Project Authors
- License copy: [LICENSES/INTER-OFL-1.1.txt](LICENSES/INTER-OFL-1.1.txt)

## Icons

The inline SVG sprite in [`assets/icons.svg`](assets/icons.svg) combines the following
openly licensed icon sets, retrieved from the [Iconify API](https://iconify.design/) on
2027-01-01. Brand names and logos are trademarks of their respective owners and are used
only to identify the linked profiles.

### Lucide

- Source: <https://lucide.dev/> (via the Iconify `lucide` collection)
- License: ISC
- License copy: [LICENSES/LUCIDE-ISC.txt](LICENSES/LUCIDE-ISC.txt)

### Simple Icons

- Source: <https://simpleicons.org/> (via the Iconify `simple-icons` collection)
- License: CC0 1.0 Universal
- License copy: [LICENSES/SIMPLE-ICONS-CC0-1.0.txt](LICENSES/SIMPLE-ICONS-CC0-1.0.txt)

## Site-specific material

The MCSheng wordmark/avatar illustration in [`assets/img/logo.svg`](assets/img/logo.svg), the
page copy, the project description, and the original cppGame project remain MCSheng's own
material. No license is granted here over that material, and the project as a whole is not
relicensed under a single open-source license. Each third-party component remains available
under the license listed above.
