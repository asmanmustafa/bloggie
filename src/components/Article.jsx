function Article({
  article,
  title,
  date,
  content,
  preview,
  body,
  excerpt,
  image,
  category,
  readTime,
  accent,
  index = 0,
  active = false,
  onActivate,
  onRead
}) {
  const data = article || {};
  const heading = title || data.title;
  const published = date || data.date;
  const text =
    content ||
    preview ||
    body ||
    excerpt ||
    data.content ||
    data.preview ||
    data.body ||
    data.excerpt;
  const cover = image || data.image;
  const label = category || data.category || "Dispatch";
  const duration = readTime || data.readTime;
  const tone = accent || data.accent || "#d0ff00";
  const key = data.id ?? index;
  const titleId = `article-title-${key}`;

  const activate = () => onActivate?.(data.id ?? index);

  return (
    <article
      className={`article${active ? " is-active" : ""}`}
      style={{ "--article-accent": tone }}
      tabIndex={0}
      aria-labelledby={titleId}
      onClick={activate}
      onFocus={activate}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      }}
    >
      <div
        className="article-media"
        style={cover ? { backgroundImage: `url(${cover})` } : undefined}
        aria-hidden="true"
      />

      <div className="article-top">
        <span className="article-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="article-cat">{label}</span>
      </div>

      <div className="article-content">
        {heading && <h3 id={titleId}>{heading}</h3>}
        {published && (
          <p className="date">
            <small>{published}</small>
          </p>
        )}
        {text && <p className="article-body">{text}</p>}
        <button
          type="button"
          className="article-read"
          onClick={(event) => {
            event.stopPropagation();
            onRead?.(data.id ?? index);
          }}
        >
          Read dispatch <span aria-hidden="true">↗</span>
        </button>
      </div>

      {duration && <span className="article-time">{duration}</span>}
    </article>
  );
}

export default Article;
