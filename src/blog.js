const base = import.meta.env?.BASE_URL ?? "/";
const asset = (path) => `${base}${path}`;

const articles = [
  {
    id: 1,
    slug: "getting-started-with-react",
    title: "Getting Started with React",
    date: "January 10, 2024",
    category: "Foundations",
    readTime: "4 min read",
    image: asset("images/dispatch-01.jpg"),
    accent: "#d0ff00",
    content:
      "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together.",
    preview:
      "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together.",
    body:
      "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together.",
    paragraphs: [
      "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together.",
      "A component is just a function that returns markup. You can compose small components into larger ones, which keeps each piece focused and testable.",
      "JSX looks like HTML, but it is syntax sugar for function calls. Expressions in curly braces let you inject data, and props let you pass that data down the tree.",
      "Start with a single component, render it into the page, then split it only when a piece earns its own name. That is the whole loop."
    ]
  },
  {
    id: 2,
    slug: "understanding-props-in-react",
    title: "Understanding Props in React",
    date: "February 5, 2024",
    category: "Components",
    readTime: "5 min read",
    image: asset("images/dispatch-02.jpg"),
    accent: "#ff9e5e",
    content:
      "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug.",
    preview:
      "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug.",
    body:
      "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug.",
    paragraphs: [
      "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug.",
      "Think of props as arguments to a function. A component receives them, renders with them, and never mutates them.",
      "When a child needs to communicate upward, pass a callback as a prop. The parent owns the state; the child reports events.",
      "Read-only does not mean inflexible. It means the source of truth stays in one place."
    ]
  },
  {
    id: 3,
    slug: "css-modules-vs-styled-components",
    title: "CSS Modules vs Styled Components",
    date: "March 15, 2024",
    category: "Styling",
    readTime: "6 min read",
    image: asset("images/dispatch-03.jpg"),
    accent: "#d98268",
    content:
      "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project.",
    preview:
      "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project.",
    body:
      "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project.",
    paragraphs: [
      "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project.",
      "Plain CSS is the simplest baseline. It is global by default, which is fine for small sites and risky for large ones.",
      "CSS Modules scope class names at build time. You keep normal CSS syntax, but every class becomes local to the component that imports it.",
      "Styled-components moves styles into JavaScript. It is convenient for dynamic styles, but it adds runtime cost and a dependency.",
      "Pick the smallest tool that solves the problem. The design system matters more than the styling library."
    ]
  }
];

const blog = {
  // Both naming styles are provided so the data works with either
  // version of the lab starter.
  name: "The Daily Notebook",
  title: "The Daily Notebook",
  author: "Alex Morgan",
  role: "Software engineer & writer",
  location: "Remote",
  tagline: "Notes on code, design, and everything in between.",
  bio:
    "I am a passionate software engineer who loves writing about technology, coding, and life. Welcome to my little corner of the internet!",
  about:
    "I am a passionate software engineer who loves writing about technology, coding, and life. Welcome to my little corner of the internet!",
  image: asset("images/alex-morgan.jpg"),
  topics: ["React", "Design systems", "Frontend craft"],
  repo: "https://github.com/asmanmustafa/bloggie",
  articles,
  posts: articles
};

export const blogData = blog;
export const posts = articles;
export default blog;
