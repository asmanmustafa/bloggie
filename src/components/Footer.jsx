import { useState } from "react";

function Footer({ blog }) {
  const data = blog || {};
  const title = data.title || data.name || "The Daily Notebook";
  const repo = data.repo || "https://github.com/asmanmustafa/bloggie";
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("idle");
  const year = new Date().getFullYear();

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isValid) {
      setStatus("error");
      setNote("Enter a valid email address.");
      return;
    }

    setStatus("success");
    setNote("You are on the list. This demo does not send email yet.");
    setEmail("");
  };

  return (
    <footer className="contact" id="contact">
      <div className="contact-inner">
        <span className="mono-label">04 / Contact</span>
        <h2 className="contact-title">
          Keep the <i>signal</i> alive.
        </h2>
        <p className="contact-copy">
          One dispatch, occasionally. Notes on React, design systems, and the
          craft of building for the web. No noise, no growth hacks.
        </p>

        <form className="subscribe" onSubmit={handleSubmit} noValidate>
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            placeholder="you@studio.com"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status !== "idle") {
                setStatus("idle");
                setNote("");
              }
            }}
            aria-invalid={status === "error"}
            aria-describedby="form-note"
            required
          />
          <button type="submit">
            Subscribe <span aria-hidden="true">→</span>
          </button>
        </form>

        <p
          id="form-note"
          className="form-note"
          data-status={status}
          role="status"
        >
          {note}
        </p>
      </div>

      <div className="contact-foot">
        <span suppressHydrationWarning>
          © {year} {title} / All rights reserved
        </span>
        <a href={repo} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <a href="#top">Back to top ↑</a>
        <span>
          Design reference:{" "}
          <a
            href="https://templatemo.com/tm-631-kinetic"
            target="_blank"
            rel="noreferrer"
          >
            TemplateMo Kinetic
          </a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
