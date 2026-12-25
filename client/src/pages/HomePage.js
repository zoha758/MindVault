import { useState } from "react";
import { Link } from "react-router-dom";
import Brand from "../components/Brand";

const demos = {
  Summaries: ["A long release guide becomes a short brief.", "Cut a release from main, run smoke tests, and roll back if checks fail."],
  Tags: ["Documents are labelled so you can filter them.", "#release  #devops  #testing"],
  "Ask": ["Ask a question and get an answer from your own notes.", "“Who helps a new teammate?” They are paired with a buddy in week one."],
};

export default function HomePage() {
  const [active, setActive] = useState("Summaries");

  // A soft light follows the pointer
  const glow = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  return (
    <div className="home" onPointerMove={glow}>
      <header className="home-bar">
        <Brand />
        <Link className="btn outline" to="/login">Log in</Link>
      </header>
      <section className="hero">
        <div>
          <h1>Keep what your team knows, and find it again.</h1>
          <p>One calm place for your team’s documents, with AI summaries, tags and answers.</p>
          <Link className="btn" to="/register">Create your account</Link>
        </div>
        <div className="glass demo">
          <div className="flex flex-wrap gap-2">
            {Object.keys(demos).map((name) => (
              <button key={name} className={name === active ? "tag chip on" : "tag chip"} aria-pressed={name === active} onClick={() => setActive(name)}>
                {name}
              </button>
            ))}
          </div>
          <div key={active} className="reveal" aria-live="polite">
            <h2>{demos[active][0]}</h2>
            <p className="sample">{demos[active][1]}</p>
            <p className="muted">Example output</p>
          </div>
        </div>
      </section>
    </div>
  );
}
