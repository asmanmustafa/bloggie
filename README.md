# The Daily Notebook

A kinetic editorial blog built with React, Vite, and a healthy amount of acid
yellow. The project keeps the original lab's component-and-props architecture
while replacing the default styling with a dark, motion-led design inspired by
the **TemplateMo Kinetic** template.

**Live site:** [asmanmustafa.github.io/bloggie](https://asmanmustafa.github.io/bloggie/)

<p>
  <img src="docs/preview-desktop.png" alt="Desktop home page with the oversized The Daily Notebook hero" width="70%" />
  <img src="docs/preview-mobile.png" alt="Mobile home page" width="26%" />
</p>

## Overview

The Daily Notebook is a single-page personal blog for Alex Morgan. It contains:

- A fixed index navigation with numbered sections.
- A full-height hero with an elastic string that follows the pointer.
- An author field guide with portrait, bio, stats, and topic tags.
- A three-card dispatch matrix that expands on selection.
- A full-screen article reader with previous/next navigation.
- A terracotta contact section with a demo newsletter form.

The app is intentionally static: all content lives in `src/blog.js`, and there is
no backend or CMS.

![Dispatch matrix with the second card hovered](docs/preview-dispatches.png)

![Full-screen dispatch reader](docs/preview-reader.png)

## Design reference

The visual direction comes from [TemplateMo Kinetic](https://templatemo.com/tm-631-kinetic).

Borrowed ideas:

- Deep onyx background with acid yellow and soft orange accents.
- Oversized **Syne** display type paired with **JetBrains Mono** body copy.
- Fixed, numbered index nav using `mix-blend-mode: difference`.
- A matrix accordion that expands one card at a time.
- A marquee ticker, outlined geometry, and a terracotta closing section.

Adapted for this project:

- The matrix contains three blog dispatches instead of nine portfolio projects.
- Selecting **Read dispatch** opens a full reader with complete article copy.
- The newsletter form includes client-side validation and status messaging.
- Layout, keyboard behavior, and reduced-motion handling were rebuilt for the
  blog content.

## Features

- **Kinetic hero** — pointer-driven elastic string rendered in SVG, drifting
  outlined boxes, and a responsive display title.
- **Dispatch matrix** — hover fills a card with orange; click, tap, or keyboard
  selection expands it. The active card reveals its cover image and full preview.
- **Reader dialog** — full article copy, metadata, previous/next navigation,
  Escape-to-close, body scroll lock, and focus restoration.
- **Responsive layout** — three-column matrix on desktop, stacked cards on
  tablets and phones.
- **Reduced motion** — animations are disabled or shortened when the visitor
  prefers reduced motion.
- **Accessible interactions** — skip link, semantic landmarks, visible focus
  styles, keyboard card activation, labeled form controls, and status messages.
- **Self-contained assets** — local portrait and dispatch covers, custom
  favicon, and no external image dependency at runtime.
- **Prerendered first paint** — `npm run build` renders the page to static HTML
  and the client hydrates it, so the notebook is readable before JavaScript
  finishes loading.
- **Visible failure states** — a boot fallback in `index.html` and an error
  boundary mean a blocked script or render error can never leave a blank page.
- **Documented design system** — color tokens and type choices live in CSS and
  are described below.

## Tech stack

| Layer | Tool |
| --- | --- |
| UI | React 19 |
| Build | Vite 8 |
| Tests | Vitest 5 + Testing Library |
| Linting | ESLint 10 |
| Styling | Plain CSS with custom properties |
| Fonts | Syne and JetBrains Mono via Google Fonts |

No CSS framework or component library is used.

## Getting started

### Prerequisites

- Node.js **20.19+** (or 22.12+)
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production preview

```bash
npm run build
npm run preview
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the client, render the prerendered HTML, and write `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the Vitest suite once |
| `npm run lint` | Run ESLint over the project |
| `npm run check` | Lint, test, and build in one pass |

## Project structure

```text
my-app/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages build and deploy
├── docs/                       # README preview images
├── scripts/
│   └── prerender.mjs           # Injects SSR markup into dist/index.html
├── public/
│   ├── favicon.svg             # Custom acid-on-onyx favicon
│   └── images/
│       ├── alex-morgan.jpg     # Author portrait
│       ├── dispatch-01.jpg     # Getting Started with React cover
│       ├── dispatch-02.jpg     # Understanding Props cover
│       └── dispatch-03.jpg     # CSS Modules vs Styled Components cover
├── src/
│   ├── App.jsx                 # Page composition and ticker
│   ├── App.css                 # Component and layout styles
│   ├── index.css               # Tokens, reset, base styles, utilities
│   ├── blog.js                 # All blog content and metadata
│   ├── main.jsx                # Hydrates prerendered HTML or mounts the SPA
│   ├── entry-server.jsx        # Build-time renderToString entry
│   ├── App.test.jsx            # Component and app tests
│   └── components/
│       ├── ErrorBoundary.jsx   # Visible fallback for render errors
│       ├── Header.jsx          # Fixed nav + kinetic hero
│       ├── KineticString.jsx   # Elastic SVG string
│       ├── About.jsx           # Author profile section
│       ├── ArticleList.jsx     # Matrix + reader dialog
│       ├── Article.jsx         # Single dispatch card
│       ├── Footer.jsx          # Contact section and demo form
│       └── index.js            # Component re-exports
├── index.html                  # Metadata, fonts, favicon
├── package.json
├── vite.config.js
└── README.md
```

> The small `.js` files beside the `.jsx` components are re-export shims. They
> let imports resolve with or without the `.jsx` extension, matching the
> original lab starter.

## How it works

### Data flow

```text
src/blog.js
    │
    └── App.jsx
          ├── Header ──> KineticString
          ├── About
          ├── ArticleList ──> Article (one per dispatch)
          │                   └── Reader dialog
          └── Footer
```

`src/App.jsx` imports the blog object and passes only the data each component
needs. `Header`, `About`, `ArticleList`, and `Footer` remain reusable and can be
rendered with their own props.

### Rendering and hydration

The app is still a static site, but it no longer ships an empty `#root`:

1. `vite build` creates the normal client bundle and a copy of `index.html`.
2. `vite build --ssr src/entry-server.jsx` creates a small server-render bundle.
3. `scripts/prerender.mjs` imports that bundle, calls `renderToString`, and
   replaces the boot fallback with the real page markup. The root gets
   `data-prerendered="true"`.
4. `src/main.jsx` calls `hydrateRoot` when that marker is present, or
   `createRoot` during local development and for a client-only fallback build.

The first paint therefore contains the hero, about section, dispatch cards, and
footer even if the JavaScript bundle is slow, blocked, or fails to load.
`ErrorBoundary` catches render errors and shows a reload panel, and the
`index.html` boot fallback explains what to do if the app never starts. The
build script logs `Prerender skipped` and keeps the client-only output if the
static render cannot be produced, so a render problem cannot break deployment.

### Components

| Component | Responsibility |
| --- | --- |
| `ErrorBoundary` | Catches unexpected render errors and shows a readable reload panel instead of an empty page. |
| `Header` | Fixed top bar, hero title, tagline, byline, and pointer-reactive background. Toggles the nav to dark text when the contact section reaches the top. |
| `KineticString` | Draws a responsive SVG string that eases toward the pointer and settles back to the center. |
| `About` | Renders the portrait, bio, stats, and topic tags. Falls back to a monogram if the portrait fails to load. |
| `ArticleList` | Owns the active-card state, computes the matrix columns, and manages the reader dialog, Escape handling, scroll lock, and focus restoration. |
| `Article` | Renders one dispatch card. Supports mouse, touch, Enter, and Space activation, plus a dedicated **Read dispatch** button. |
| `Footer` | Contact copy, demo newsletter form, repository link, and design credit. |

### Reader behavior

1. Select **Read dispatch** on any card.
2. The dialog opens, focus moves to **Close**, and the page behind it stops
   scrolling.
3. Use **Previous** / **Next** to move through the dispatches.
4. Press **Escape**, select **Close**, or click the backdrop to dismiss.
5. Focus returns to the card that opened the reader.

The reader is client-state driven rather than URL driven. Refreshing the page
returns to the home view; deep links to individual dispatches are a natural next
step.

### Newsletter form

The form validates the email format in the browser and shows a success note. It
does **not** send data anywhere. Replace `handleSubmit` in
`src/components/Footer.jsx` with a real endpoint when a backend is available.

## Editing content

### Blog metadata

Edit the `blog` object in `src/blog.js`:

```js
const blog = {
  name: "The Daily Notebook",
  title: "The Daily Notebook",
  author: "Alex Morgan",
  role: "Software engineer & writer",
  location: "Remote",
  tagline: "Notes on code, design, and everything in between.",
  bio: "...",
  image: asset("images/alex-morgan.jpg"),
  topics: ["React", "Design systems", "Frontend craft"],
  repo: "https://github.com/asmanmustafa/bloggie",
  articles,
  posts: articles
};
```

Both `name`/`title` and `articles`/`posts` aliases are kept for compatibility
with the original lab starter.

### Articles

Each article supports these fields:

| Field | Purpose |
| --- | --- |
| `id` | Stable key and reader lookup |
| `slug` | Human-readable identifier for future routing |
| `title` | Card and reader heading |
| `date` | Display date |
| `category` | Small card label |
| `readTime` | Reading estimate |
| `image` | Cover image URL |
| `accent` | Optional per-card accent color |
| `content` / `preview` / `body` | Short preview text (kept for compatibility) |
| `paragraphs` | Full reader copy, rendered one paragraph at a time |

To add a dispatch:

1. Add a cover image to `public/images/`.
2. Duplicate an article object in `src/blog.js`.
3. Give it a unique `id` and `slug`.
4. Point `image` at the new file with `asset("images/your-file.jpg")`.
5. Add the paragraphs you want to appear in the reader.

The matrix and reader adapt automatically to the length of `articles`.

### Images and base path

`src/blog.js` builds public asset URLs through Vite's `BASE_URL`:

```js
const base = import.meta.env?.BASE_URL ?? "/";
const asset = (path) => `${base}${path}`;
```

That keeps images working when the site is hosted at a subpath such as
`https://username.github.io/bloggie/` after setting `base` in `vite.config.js`.

## Design system

### Palette

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#08080A` | Onyx page background |
| `--text` | `#EFEFEF` | Primary text |
| `--muted` | `rgba(239, 239, 239, 0.62)` | Secondary text |
| `--acid` | `#D0FF00` | Primary accent, labels, highlights |
| `--warm` | `#FF9E5E` | Hover fill, grip, secondary accent |
| `--terracotta` | `#D98268` | Contact section background |
| `--surf-1` | `#0D0D11` | Card surface |
| `--surf-2` | `#131319` | Active card surface |
| `--line` | `rgba(239, 239, 239, 0.16)` | Borders and dividers |

### Typography

- **Syne** (700/800) for the hero, section titles, card titles, and buttons.
- **JetBrains Mono** (400/500/700) for body copy, labels, navigation, and
  metadata.
- Display headings use tight line heights (`0.82–0.92`) and negative letter
  spacing to echo the Kinetic template.

Fonts are loaded in `index.html` from Google Fonts.

### Motion

- Elastic string: `requestAnimationFrame` easing in `KineticString`.
- Drifting outlined boxes: CSS `@keyframes drift`.
- Marquee: CSS `@keyframes ticker` with a duplicated track.
- Matrix expansion: animated `grid-template-columns`.
- Reader entrance: `fade-in` backdrop and `rise` sheet.
- All decorative motion is reduced or disabled under
  `prefers-reduced-motion: reduce`.

### Layout

- The page uses a fluid gutter: `clamp(18px, 4vw, 46px)`.
- The hero and content are capped at `1320px`.
- The matrix uses `grid-template-columns` computed from the active card, giving
  the selected dispatch more space.
- Breakpoints: `1080px`, `900px`, `700px`, and `480px`.

## Accessibility

- Skip link to the dispatches section.
- Semantic `nav`, `header`, `main`, and `footer` landmarks.
- Visible `:focus-visible` outlines.
- Cards are keyboard focusable and activate with Enter or Space.
- The reader supports Escape, moves focus to **Close**, and restores focus to the
  originating card.
- Form controls have a visually hidden label, `aria-invalid`, and a live
  `role="status"` note.
- Portrait has descriptive alt text and a monogram fallback.
- Decorative elements (string, boxes, ticker, asterisk) are hidden from
  assistive technology.
- Reduced-motion media query shortens or disables animations.

The reader is a single-dialog demo and does not implement a full focus trap. If
you add nested dialogs or more interactive content, add a focus-trap utility.

## Testing

```bash
npm test
```

The suite in `src/App.test.jsx` covers:

- `Header` props.
- `About` props.
- `Article` props.
- One article per item in `ArticleList`.
- The full `App` rendered from `blog.js`.
- The error boundary fallback.

Build, lint, and test before shipping:

```bash
npm run check
```

`npm run build` also verifies the prerender path. A successful build prints a
`Prerendered … characters into dist/index.html` line, and the generated HTML
contains `data-prerendered="true"` plus the rendered page markup.

## Deployment

The production build is a static site:

```bash
npm run build
```

Deploy the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare
Pages, GitHub Pages, an S3 bucket, and so on).

### GitHub Pages

The repository is [asmanmustafa/bloggie](https://github.com/asmanmustafa/bloggie)
and the site is published at **https://asmanmustafa.github.io/bloggie/**.

Deployment is automated by `.github/workflows/deploy.yml`:

1. Push to `main` (or run the workflow manually).
2. The workflow installs dependencies, builds with `VITE_BASE=/bloggie/`, and
   uploads `dist/` as a Pages artifact.
3. GitHub Pages serves the artifact at the URL above.

`vite.config.js` reads the base path from `VITE_BASE` and falls back to `/` for
local development. The image helper in `src/blog.js` uses
`import.meta.env.BASE_URL`, so local images follow the same base path.

The workflow fails before deploying if linting or tests fail, or if the built
`dist/index.html` no longer contains the prerendered markup.

### Push over SSH

The local remote points at SSH:

```bash
git remote set-url origin git@github.com:asmanmustafa/bloggie.git
```

The `opencode desktop deploy key` is registered on the repository with write
access. To recreate the setup on another machine:

```bash
ssh-keygen -t ed25519 -C "your-email@example.com" -f ~/.ssh/id_ed25519
ssh -T git@github.com
git push origin main
```

Add the contents of `~/.ssh/id_ed25519.pub` as a repository **deploy key** with
write access (Settings → Deploy keys) or as an account SSH key
(Settings → SSH and GPG keys) before the final push.

## Credits

- **Design reference:** [TemplateMo Kinetic](https://templatemo.com/tm-631-kinetic)
  by TemplateMo. The onyx/acid/terracotta palette, typographic scale, and matrix
  interaction are adapted from that template.
- **Dispatch cover photography:** TemplateMo Kinetic image set
  (`project-01.jpg`, `project-05.jpg`, `project-09.jpg`).
- **Portrait:** [Unsplash photo 1500648767791-00dcc994a43e](https://images.unsplash.com/photo-1500648767791-00dcc994a43e).
- **Fonts:** [Syne](https://fonts.google.com/specimen/Syne) and
  [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google
  Fonts.
- **Built with:** [React](https://react.dev/) and [Vite](https://vite.dev/).

## Limitations and next steps

- Content is static and edited in `src/blog.js`; there is no CMS.
- The newsletter form is a front-end demo only.
- Reader state is not reflected in the URL, so articles cannot be deep-linked
  or refreshed directly.
- The portrait and covers are placeholder editorial imagery.
- Possible next steps: add client-side routing or hash routes for dispatches,
  an RSS feed, a real newsletter endpoint, and a focus-trapped dialog.

## Redesign summary

- Replaced the default lab styling with a full Kinetic-inspired design system.
- Added a fixed numbered index, elastic hero string, drifting geometry, acid
  ticker, author field guide, dispatch matrix, full reader, and contact section.
- Added local image assets, a custom favicon, and page metadata.
- Kept the original component/props structure and all existing tests passing.
- Added responsive behavior, reduced-motion support, keyboard interactions, and
  documentation for content editing and deployment.
