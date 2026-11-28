import blog from "./blog";
import Header from "./components/Header";
import About from "./components/About";
import ArticleList from "./components/ArticleList";
import Footer from "./components/Footer";
import "./App.css";

const TICKER = [
  "React",
  "Props",
  "Design systems",
  "CSS",
  "Components",
  "Field notes"
];

function App() {
  return (
    <div className="app">
      <a className="skip-link" href="#dispatches">
        Skip to dispatches
      </a>

      <Header
        name={blog.name}
        title={blog.title}
        author={blog.author}
        tagline={blog.tagline}
        blog={blog}
      />

      <main className="main" id="main">
        <About
          author={blog.author}
          bio={blog.bio}
          about={blog.about}
          image={blog.image}
          blog={blog}
          articleCount={blog.articles.length}
        />

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy}>
                {TICKER.map((item) => (
                  <span key={`${copy}-${item}`}>
                    {item} <b>✳</b>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <ArticleList articles={blog.articles} posts={blog.posts} />
      </main>

      <Footer blog={blog} />
    </div>
  );
}

export default App;
