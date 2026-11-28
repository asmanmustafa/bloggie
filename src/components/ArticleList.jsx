import Article from "./Article";

function ArticleList({ articles, posts, children }) {
  const list = articles || posts || [];

  return (
    <section className="article-list" id="articles">
      <h2>Articles</h2>
      {children}
      {list.map((article, index) => (
        <Article
          key={article.id ?? index}
          title={article.title}
          date={article.date}
          content={article.content}
          preview={article.preview}
          body={article.body}
          {...article}
        />
      ))}
    </section>
  );
}

export default ArticleList;
