import Link from "next/link";
import { supportedLanguages } from "@/lib/project";

const topics = [
  {
    number: "01",
    title: "Understand your options",
    description:
      "Get familiar with РВПО and ВНЖ, the terms you may encounter, and how the pathways differ.",
    label: "Start with the basics",
  },
  {
    number: "02",
    title: "Follow the process",
    description:
      "Explore practical, step-by-step guidance designed to make administrative procedures easier to understand.",
    label: "Explore migration guides",
  },
  {
    number: "03",
    title: "Learn from experiences",
    description:
      "Read reviewed student case studies to understand what others experienced. Personal stories are not legal rules.",
    label: "Case studies — coming soon",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Informy home">
          <span className="brand-mark">i</span>
          <span>informy</span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/guides">Migration guides</Link>
          <Link href="/news">Latest news</Link>
          <Link href="/cases">Case studies</Link>
          <a href="#pathways">Pathways</a>
          <a href="#how-it-helps">How it helps</a>
          <a href="#languages">Languages</a>
        </nav>
        <a className="header-cta" href="#pathways">
          Explore the guide <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> MADE FOR YOUR NEXT CHAPTER</div>
          <h1>Make sense of your <em>next step</em> in Russia.</h1>
          <p className="hero-description">
            Clear, practical information for international students navigating
            residence permits and life’s important paperwork in Russia.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#pathways">
              Explore your options <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#how-it-helps">See how Informy helps <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-note">
            <span className="note-icon" aria-hidden="true">✳</span>
            Built to make complicated information feel more approachable.
          </div>
        </div>

        <div className="hero-art" aria-label="Illustration of a student planning their journey">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-card card-back"><span>YOUR JOURNEY</span><strong>One step<br />at a time.</strong><i>✳</i></div>
          <div className="art-card card-front">
            <div className="card-top"><span className="mini-logo">i</span><span>INFORMY NOTES</span><span>•••</span></div>
            <div className="card-line line-long" />
            <div className="card-line line-short" />
            <div className="card-check"><span>✓</span><div><b>Know your route</b><small>Understand the options</small></div></div>
            <div className="card-check"><span>✓</span><div><b>Prepare with clarity</b><small>Find the next step</small></div></div>
            <div className="card-footer"><span>YOUR FUTURE, IN FOCUS</span><span>↗</span></div>
          </div>
          <div className="floating-stamp">A clearer<br />way forward <span>✳</span></div>
          <div className="art-caption">INFORMATION THAT MOVES WITH YOU</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Informy principles">
        <div><span className="trust-symbol">◎</span><span>Clear explanations</span></div>
        <div><span className="trust-symbol">↗</span><span>Practical next steps</span></div>
        <div><span className="trust-symbol">✳</span><span>Student perspectives</span></div>
        <div><span className="trust-symbol">⌖</span><span>Official sources matter</span></div>
      </section>

      <section className="pathways-section" id="pathways">
        <div className="section-heading">
          <div>
            <div className="eyebrow">A GOOD PLACE TO BEGIN</div>
            <h2>Find the information<br />you came for.</h2>
          </div>
          <p>Whether you are just getting started or already preparing documents, take things one clear step at a time.</p>
        </div>
        <div className="topic-grid">
          {topics.map((topic) => (
            <article className="topic-card" key={topic.number}>
              <div className="topic-top"><span>{topic.number}</span><span aria-hidden="true">↗</span></div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <div className="topic-label">{topic.label}</div>
              {topic.number === "02" ? <Link className="topic-label" href="/guides">Open guides ↗</Link> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="news-promo">
        <div><div className="eyebrow">KEEP UP TO DATE</div><h2>New information,<br /><em>when it matters.</em></h2><p>Find the latest announcements and updates for international students in Russia.</p></div>
        <Link className="solid-link" href="/news">Explore latest news ↗</Link>
      </section>

      <section className="how-section" id="how-it-helps">
        <div className="how-intro">
          <div className="eyebrow">INFORMATION WITH CARE</div>
          <h2>Know what is official.<br /><em>Learn what is personal.</em></h2>
          <p>Migration procedures deserve careful, up-to-date information. Informy is designed to show where guidance comes from, when it was checked, and when something is simply one student’s experience.</p>
        </div>
        <div className="principle-list">
          <div><span>01</span><section><h3>Official information, clearly marked</h3><p>Guides will link to authoritative sources and show when the information was last reviewed.</p></section></div>
          <div><span>02</span><section><h3>Real experiences, responsibly shared</h3><p>Student stories will be reviewed before publication and kept separate from official requirements.</p></section></div>
          <div><span>03</span><section><h3>Language should never be a barrier</h3><p>Informy is planned in English, Persian, Russian, and Arabic, with translations reviewed for accuracy.</p></section></div>
        </div>
      </section>

      <section className="language-section" id="languages">
        <div>
          <div className="eyebrow">YOUR LANGUAGE, YOUR UNDERSTANDING</div>
          <h2>Information should<br />feel familiar.</h2>
        </div>
        <div className="language-content">
          <p>Informy is being prepared for students who are more comfortable learning in different languages.</p>
          <div className="language-list">
            {supportedLanguages.map((language) => (
              <span className="language-pill" key={language.code}><b>{language.code.toUpperCase()}</b>{language.name}</span>
            ))}
          </div>
          <span className="language-status">MULTILINGUAL SUPPORT IS IN DEVELOPMENT</span>
        </div>
      </section>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link>
        <p>Clearer information. More confident next steps.</p>
        <span className="footer-note">Informational project · Not legal advice</span>
        <span className="copyright">© {new Date().getFullYear()} Informy</span>
      </footer>
    </main>
  );
}
