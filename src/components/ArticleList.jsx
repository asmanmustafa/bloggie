import { useEffect, useRef, useState } from "react";
import Article from "./Article";

function ArticleList({ articles, posts, children }) {
  const list = articles || posts || [];
  const [activeId, setActiveId] = useState(() => list[0]?.id ?? 0);
  const [readerId, setReaderId] = useState(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const readerIndex = list.findIndex((article) => article.id === readerId);
  const reader = readerIndex >= 0 ? list[readerIndex] : null;

  useEffect(() => {
    if (readerId == null) return undefined;

    lastFocusedRef.current = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setReaderId(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("reader-open");
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("reader-open");
      lastFocusedRef.current?.focus?.();
    };
  }, [readerId]);

  const openReader = (id) => setReaderId(id);
  const closeReader = () => setReaderId(null);

  const stepReader = (direction) => {
    if (readerIndex < 0 || list.length === 0) return;
    const nextIndex = (readerIndex + direction + list.length) % list.length;
    setReaderId(list[nextIndex].id);
  };

  const columns =
    list
      .map((article, index) =>
        (article.id ?? index) === activeId ? "2.4fr" : "1fr"
      )
      .join(" ") || "1fr";

  const readerParagraphs = reader
    ? (reader.paragraphs?.length
        ? reader.paragraphs
        : [reader.content || reader.preview || reader.body || reader.excerpt]
      ).filter(Boolean)
    : [];

  return (
    <section className="dispatches section" id="dispatches">
      <div className="section-head">
        <div>
          <span className="mono-label">03 / Dispatches</span>
          <h2 className="section-title">
            The <i>Index</i>
          </h2>
        </div>
        <p className="section-note">
          Working notes on components, styling, and the small decisions that
          shape a page. Hover to expand a card; select read to open the full
          dispatch.
        </p>
      </div>

      <div
        className="matrix"
        style={{ "--columns": columns }}
        data-count={list.length}
      >
        {list.map((article, index) => (
          <Article
            key={article.id ?? index}
            {...article}
            article={article}
            index={index}
            active={(article.id ?? index) === activeId}
            onActivate={setActiveId}
            onRead={openReader}
          />
        ))}
      </div>

      {children}

      {reader && (
        <div
          className="reader"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeReader();
          }}
        >
          <div className="reader-sheet">
            <div className="reader-top">
              <span className="mono-label">
                Dispatch {String(readerIndex + 1).padStart(2, "0")} /{" "}
                {reader.category || "Field note"}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="reader-close"
                onClick={closeReader}
                aria-label="Close dispatch"
              >
                Close ×
              </button>
            </div>

            <h2 id="reader-title">{reader.title}</h2>

            <div className="reader-meta">
              {reader.date && <span>{reader.date}</span>}
              {reader.readTime && <span>{reader.readTime}</span>}
              {reader.category && <span>{reader.category}</span>}
            </div>

            <div className="reader-copy">
              {readerParagraphs.map((paragraph, index) => (
                <p key={`${reader.id ?? readerIndex}-${index}`}>{paragraph}</p>
              ))}
            </div>

            <div className="reader-foot">
              <button type="button" onClick={() => stepReader(-1)}>
                ← Previous
              </button>
              <button type="button" onClick={() => stepReader(1)}>
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ArticleList;
