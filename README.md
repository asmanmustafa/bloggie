# Lab: Blog Site — React Components and Props

A static personal blog built with React and Vite. All blog content lives in
`src/blog.js` and is passed down from `src/App.jsx` to the components through
props.

## Task 1 — Define the Problem

Build a personal blog site that displays a header, an "about the author"
section, and a list of articles.

## Task 2 — Determine the Design

Component tree:

```
App
├── Header
└── main
    ├── About
    └── ArticleList
        └── Article (one per post)
```

Each component was designed in isolation and receives only the data it needs.

## Task 3 — Develop the Code

Files created:

- `src/blog.js` — blog data (title, author, bio, image, articles)
- `src/components/Header.jsx` — receives `name` / `title`, `author`, `tagline`
- `src/components/About.jsx` — receives `author`, `bio`, `image`
- `src/components/ArticleList.jsx` — receives `articles` / `posts`, maps to `Article`
- `src/components/Article.jsx` — receives `title`, `date`, `content` / `preview`
- `src/App.jsx` — imports the data and passes props to each component
- `src/App.css` — layout and styling

Small `.js` re-export files are also provided in `src/components/` so the
components can be imported with or without a `.jsx` extension, matching either
version of the lab starter.

## Task 4 — Test and Refine

Run locally:

```bash
npm install
npm run dev
```

Verify with:

```bash
npm run build
```

## Task 5 — Document and Maintain

Tools and resources:

- React — https://react.dev/learn/components
- React props — https://react.dev/learn/passing-props-to-a-component
- Vite — https://vite.dev/
- GitHub repo — https://github.com/asmanmustafa/bloggie
