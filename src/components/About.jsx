function About({
  author,
  bio,
  image,
  about,
  description,
  blog,
  articleCount
}) {
  const data = blog || {};
  const who = author || data.author || "the author";
  const text = bio || about || description || data.bio || data.about || "";
  const src = image || data.image;
  const count = articleCount ?? data.articles?.length ?? 0;
  const role = data.role || "Software engineer & writer";
  const location = data.location || "Remote";
  const topics = data.topics || ["React", "Design systems", "Frontend craft"];

  return (
    <section className="about section" id="about">
      <div className="section-head">
        <div>
          <span className="mono-label">02 / About</span>
          <h2 className="section-title">About {who}</h2>
        </div>
        <p className="section-note">
          The person behind the notebook. A short field guide to the voice,
          the obsessions, and the work in progress.
        </p>
      </div>

      <div className="about-grid">
        <figure className="about-portrait">
          <div className="portrait-frame">
            <span className="portrait-monogram" aria-hidden="true">
              AM
            </span>
            {src && (
              <img
                src={src}
                alt={`Portrait of ${who}`}
                width="900"
                height="1125"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            )}
            <span className="portrait-index">A / 01</span>
          </div>
          <figcaption>
            {who} — {role}, {location}
          </figcaption>
        </figure>

        <div className="about-copy">
          <p className="about-lede">{text}</p>
          <p className="about-secondary">
            This notebook is where I untangle the decisions behind the code:
            the component boundaries, the type choices, the tiny interaction
            that makes a page feel alive. Expect field notes, not hot takes.
          </p>

          <dl className="about-stats">
            <div>
              <dt>Dispatches</dt>
              <dd>{count > 0 ? String(count).padStart(2, "0") : "—"}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>React / UI</dd>
            </div>
            <div>
              <dt>Based</dt>
              <dd>{location}</dd>
            </div>
          </dl>

          <ul className="about-topics" aria-label="Topics covered">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
