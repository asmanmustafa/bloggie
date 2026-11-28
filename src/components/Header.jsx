import { useEffect, useState } from "react";
import KineticString from "./KineticString";

const HERO_BOXES = [
  { left: "5%", top: "16%", size: "82px", tone: "acid", dx: "18px", dy: "26px", delay: "0s" },
  { left: "18%", top: "68%", size: "54px", tone: "warm", dx: "-22px", dy: "-14px", delay: "-3s" },
  { left: "34%", top: "12%", size: "34px", tone: "", dx: "12px", dy: "30px", delay: "-6s" },
  { left: "62%", top: "74%", size: "110px", tone: "acid", dx: "-26px", dy: "-20px", delay: "-2s" },
  { left: "78%", top: "20%", size: "48px", tone: "warm", dx: "20px", dy: "18px", delay: "-8s" },
  { left: "90%", top: "58%", size: "72px", tone: "", dx: "-16px", dy: "-28px", delay: "-4s" }
];

function Header({ name, title, author, tagline, blog }) {
  const data = blog || {};
  const heading = title || name || data.title || data.name || "My Blog";
  const byline = author || data.author;
  const subheading = tagline || data.tagline;
  const [onLight, setOnLight] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");

    if (!contact) return undefined;

    const update = () => {
      setOnLight(contact.getBoundingClientRect().top <= 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <nav
        className={`topbar${onLight ? " on-light" : ""}`}
        aria-label="Primary navigation"
      >
        <a className="brand" href="#top">
          N<span>O</span>TEBOOK
        </a>
        <div className="nav-index">
          <a href="#top">01 / Index</a>
          <a href="#about">02 / About</a>
          <a href="#dispatches">03 / Dispatches</a>
          <a href="#contact">04 / Contact</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-field" aria-hidden="true">
          {HERO_BOXES.map((box, index) => (
            <span
              key={`${box.left}-${box.top}`}
              className={`hero-box ${box.tone}`.trim()}
              style={{
                left: box.left,
                top: box.top,
                width: box.size,
                height: box.size,
                animationDelay: box.delay,
                "--dx": box.dx,
                "--dy": box.dy,
                "--rot": `${index % 2 === 0 ? 8 : -6}deg`
              }}
            />
          ))}
        </div>

        <KineticString />

        <div className="hero-inner">
          <span className="mono-label">Independent tech journal // Vol. 01</span>
          <h1 className="hero-title">
            {heading}
            <span className="title-mark" aria-hidden="true">
              ✳
            </span>
          </h1>
          {subheading && <p className="hero-tagline">{subheading}</p>}

          <div className="hero-meta">
            {byline && (
              <p className="byline">
                Words by <strong>{byline}</strong>
              </p>
            )}
            <a className="hero-cta" href="#dispatches">
              Read the dispatches <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <div className="hero-foot">
          <span className="mono-label">Est. 2024 / Onyx &amp; acid</span>
          <span className="hero-hint">[ move cursor to bend the string ]</span>
        </div>
      </header>
    </>
  );
}

export default Header;
