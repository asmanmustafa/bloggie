const articles = [
  {
    id: 1,
    title: "Getting Started with React",
    date: "January 10, 2024",
    content:
      "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together.",
    preview:
      "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together.",
    body:
      "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together."
  },
  {
    id: 2,
    title: "Understanding Props in React",
    date: "February 5, 2024",
    content:
      "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug.",
    preview:
      "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug.",
    body:
      "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug."
  },
  {
    id: 3,
    title: "CSS Modules vs Styled Components",
    date: "March 15, 2024",
    content:
      "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project.",
    preview:
      "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project.",
    body:
      "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project."
  }
];

const blog = {
  // Both naming styles are provided so the data works with either
  // version of the lab starter.
  name: "The Daily Notebook",
  title: "The Daily Notebook",
  author: "Alex Morgan",
  tagline: "Notes on code, design, and everything in between.",
  bio:
    "I am a passionate software engineer who loves writing about technology, coding, and life. Welcome to my little corner of the internet!",
  about:
    "I am a passionate software engineer who loves writing about technology, coding, and life. Welcome to my little corner of the internet!",
  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
  articles,
  posts: articles
};

export const blogData = blog;
export const posts = articles;
export default blog;
