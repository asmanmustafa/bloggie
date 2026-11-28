function About({ author, bio, image, about, description, blog }) {
  const data = blog || {};
  const who = author || data.author || "the author";
  const text = bio || about || description || data.bio || data.about || "";
  const src = image || data.image;

  return (
    <section className="about" id="about">
      {src && <img className="about-image" src={src} alt={who} width="200" />}
      <div className="about-text">
        <h2>About {who}</h2>
        <p>{text}</p>
      </div>
    </section>
  );
}

export default About;
