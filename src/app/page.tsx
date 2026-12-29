"use client";

import Link from "next/link";
import LanguageSwitcher from "@/components/language-switcher";
import { supportedLanguages } from "@/lib/project";
import { useLocale } from "@/components/locale-provider";

export default function Home() {
  const { copy } = useLocale();

  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Informy home"><span className="brand-mark">i</span><span>informy</span></Link>
        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/guides">{copy.navGuides}</Link><Link href="/news">{copy.navNews}</Link><Link href="/cases">{copy.navCases}</Link>
          <a href="#pathways">{copy.navPathways}</a><a href="#how-it-helps">{copy.navHow}</a><a href="#languages">{copy.navLanguages}</a>
        </nav>
        <div className="header-tools"><LanguageSwitcher /><a className="header-cta" href="#pathways">{copy.explore} <span aria-hidden="true">↗</span></a></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> {copy.eyebrow}</div>
          <h1>{copy.titleStart} <em>{copy.titleEmphasis}</em> {copy.titleEnd}</h1>
          <p className="hero-description">{copy.heroDescription}</p>
          <div className="hero-actions"><a className="button button-primary" href="#pathways">{copy.exploreOptions} <span aria-hidden="true">↗</span></a><a className="text-link" href="#how-it-helps">{copy.seeHow} <span aria-hidden="true">→</span></a></div>
          <div className="hero-note"><span className="note-icon" aria-hidden="true">✳</span>{copy.heroNote}</div>
        </div>
        <div className="hero-art" aria-label="Illustration of a student planning their journey">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-sun" />
          <div className="art-card card-back"><span>YOUR JOURNEY</span><strong>One step<br />at a time.</strong><i>✳</i></div>
          <div className="art-card card-front"><div className="card-top"><span className="mini-logo">i</span><span>INFORMY NOTES</span><span>•••</span></div><div className="card-line line-long" /><div className="card-line line-short" /><div className="card-check"><span>✓</span><div><b>Know your route</b><small>Understand the options</small></div></div><div className="card-check"><span>✓</span><div><b>Prepare with clarity</b><small>Find the next step</small></div></div><div className="card-footer"><span>YOUR FUTURE, IN FOCUS</span><span>↗</span></div></div>
          <div className="floating-stamp">A clearer<br />way forward <span>✳</span></div><div className="art-caption">INFORMATION THAT MOVES WITH YOU</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Informy principles">
        {copy.trust.map((item, index) => <div key={item}><span className="trust-symbol">{["◎", "↗", "✳", "⌖"][index]}</span><span>{item}</span></div>)}
      </section>

      <section className="pathways-section" id="pathways">
        <div className="section-heading"><div><div className="eyebrow">{copy.start}</div><h2>{copy.find}<br />{copy.findEnd}</h2></div><p>{copy.intro}</p></div>
        <div className="topic-grid">
          {copy.topics.map((topic, index) => <article className="topic-card" key={topic[0]}>
            <div className="topic-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></div><h3>{topic[0]}</h3><p>{topic[1]}</p><div className="topic-label">{topic[2]}</div>
            {index === 1 ? <Link className="topic-label" href="/guides">{copy.openGuides} ↗</Link> : null}
            {index === 3 ? <Link className="topic-label" href="/work">Explore work guidance ↗</Link> : null}
          </article>)}
        </div>
      </section>

      <section className="news-promo"><div><div className="eyebrow">{copy.newsEyebrow}</div><h2>{copy.newsTitle}<br /><em>{copy.newsEmphasis}</em></h2><p>{copy.newsDescription}</p></div><Link className="solid-link" href="/news">{copy.latestNews} ↗</Link></section>

      <section className="how-section" id="how-it-helps">
        <div className="how-intro"><div className="eyebrow">{copy.care}</div><h2>{copy.official}<br /><em>{copy.personal}</em></h2><p>{copy.careDescription}</p></div>
        <div className="principle-list">{copy.principles.map((principle, index) => <div key={principle[0]}><span>0{index + 1}</span><section><h3>{principle[0]}</h3><p>{principle[1]}</p></section></div>)}</div>
      </section>

      <section className="language-section" id="languages">
        <div><div className="eyebrow">{copy.languageEyebrow}</div><h2>{copy.languageTitle}<br />{copy.languageEnd}</h2></div>
        <div className="language-content"><p>{copy.languageDescription}</p><div className="language-list">{supportedLanguages.map((language) => <span className="language-pill" key={language.code}><b>{language.code.toUpperCase()}</b>{language.name}</span>)}</div><span className="language-status">{copy.languageStatus}</span></div>
      </section>

      <footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link><p>{copy.footer}</p><span className="footer-note">{copy.disclaimer}</span><span className="copyright">© {new Date().getFullYear()} Informy</span></footer>
    </main>
  );
}
