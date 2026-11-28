function Header({ name, title, author, tagline, blog }) {
  const data = blog || {};
  const heading = title || name || data.title || data.name || "My Blog";
  const byline = author || data.author;
  const subheading = tagline || data.tagline;

  return (
    <header className="header">
      <h1>{heading}</h1>
      {subheading && <p className="tagline">{subheading}</p>}
      {byline && (
        <p className="byline">
          Written by <strong>{byline}</strong>
        </p>
      )}
    </header>
  );
}

export default Header;
