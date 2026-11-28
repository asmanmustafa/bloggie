import blog from "./blog";
import Header from "./components/Header";
import About from "./components/About";
import ArticleList from "./components/ArticleList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header
        name={blog.name}
        title={blog.title}
        author={blog.author}
        tagline={blog.tagline}
      />

      <main className="main">
        <About
          author={blog.author}
          bio={blog.bio}
          about={blog.about}
          image={blog.image}
        />

        <ArticleList articles={blog.articles} posts={blog.posts} />
      </main>
    </div>
  );
}

export default App;
