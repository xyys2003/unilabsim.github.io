# UniLab project page

A single-file, dependency-free static site for the UniLab embodied-RL training
framework. Built to be hosted on any CDN.

## Layout

```
index.html              # the page
styles/main.css         # styles
scripts/main.js         # smooth scroll + copy BibTeX + nav highlight
scripts/hero.js         # hero animation
assets/                 # images, videos, logos, favicon (see assets/README.md)
```

The page is one HTML file with section anchors (`#highlights`, `#architecture`,
`#support`, `#comparison`, `#demos`, `#bibtex`). There are no subpages.

## Preview locally

Any static server works. Two zero-install options:

```powershell
# Python 3
python -m http.server 8001

# Node (npx)
npx --yes serve . -l 8001
```

Open <http://localhost:8001>. (Port 8001 — 8000 is typically taken by
another local project.) The page references assets with absolute paths
(`/styles/main.css`, `/scripts/main.js`, `/assets/...`), which assume the site
is served from the root of its host. For a project-style URL like
`https://user.github.io/unilab/`, see the **Deploy** section below.

## Deploy

### Cloudflare Pages / Vercel / Netlify / S3+CloudFront (root domain)

No changes needed. Point the host at this folder; absolute paths resolve from
the domain root. This is the recommended setup.

### GitHub Pages — user / org site (`user.github.io`)

Same as above — root domain, no changes needed.

### GitHub Pages — project site (`user.github.io/unilab/`)

Absolute paths break under a sub-path. Either:

1. Add `<base href="/unilab/">` near the top of `<head>` in `index.html`, **or**
2. Rewrite the four asset references from `/styles/...`, `/scripts/...`,
   `/assets/...` to relative paths (`styles/...`, `scripts/...`, `assets/...`).

The placeholder `href="#"` links in the page (`Paper`, `GitHub`, `Docs`) are
intentionally unwired — fill them in `index.html` when you have URLs.

## Replacing placeholders with real assets

Every figure/video slot is a `<div class="placeholder">` with a `data-asset-id`
that maps to a row in `assets/README.md` and back to a section in the
`UniLab Paper Assets TODO.pdf`. Swap the placeholder element for an `<img>` or
`<video>` once the asset is ready — see `assets/README.md` for examples and
recommended dimensions.

## Editing content

- Text lives directly in `index.html` — there is no CMS, no JSON, no build.
- Visual tokens (colors, spacing, font) are CSS custom properties at the top of
  `styles/main.css` under `:root`.
- The page is in English. If a second language is added later, the cleanest
  path is a separate `index.zh.html` and a small language switcher.

## Why no framework?

The page is a static project page with no interactive state worth managing.
Pure HTML/CSS keeps it (a) trivially CDN-cacheable, (b) fast on first paint, and
(c) easy for anyone to edit without a build toolchain. Inter is loaded from a
CDN as the one external dependency; if you want fully offline, drop the
`<link rel="stylesheet" href="https://rsms.me/inter/inter.css">` line — the CSS
falls back to the system sans-serif stack.
