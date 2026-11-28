function Article({ article, title, date, content, preview, body, excerpt }) {
  const data = article || {};
  const heading = title || data.title;
  const published = date || data.date;
  const text =
    content || preview || body || excerpt ||
    data.content || data.preview || data.body || data.excerpt;

  return (
    <article className="article">
      {heading && <h3>{heading}</h3>}
      {published && (
        <p className="date">
          <small>{published}</small>
        </p>
      )}
      {text && <p className="article-body">{text}</p>}
    </article>
  );
}

export default Article;
