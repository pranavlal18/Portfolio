/**
 * StickerHero — paper-collage hero, rewritten for Phase 2:
 * positioning-first (not availability-first), sentence-case, Fraunces hierarchy,
 * static collage of the six Raea posters as the visual anchor.
 * No autoplaying video in the hero. Actions: Explore projects ↓ / Download résumé.
 */
export default function StickerHero() {
  return (
    <div className="hero" id="work">
      <p className="kicker"><i aria-hidden="true"></i> Python, backend, applied AI</p>

      <div className="hero-grid">
        <div className="hero-copy">
          <h1 className="hero-h1">
            <span>I build <em>Python applications</em>,</span>
            <span><em>backend systems</em></span>
            <span>and <em>applied AI</em> solutions.</span>
          </h1>
          <p className="lede">
            I build LangGraph agents, RAG pipelines and APIs on PostgreSQL. Everything below is evaluated before release and traced end to end.
          </p>
          <div className="hero-cta">
            <a className="btn btn-ink" href="#featured">Explore projects ↓</a>
            <a className="btn btn-paper" href="/resume.pdf" download="Pranav-Lal-Resume.pdf">Download PDF</a>
          </div>
          <p className="hero-note"><strong>Six featured projects</strong>, MCA 2025, Thrissur, Kerala</p>
        </div>

        {/* Static collage — the six Raea-generated posters, grid = focal point */}
        <div className="poster-collage" aria-hidden="true">
          <figure className="poster-card poster-fisherman"><img src="/media/cards/fisherman-poster.png" alt="" width="840" height="440" loading="eager" decoding="async" /></figure>
          <figure className="poster-card poster-coderag"><img src="/media/cards/coderag-poster.png" alt="" width="840" height="440" loading="eager" decoding="async" /></figure>
          <figure className="poster-card poster-dudhwala"><img src="/media/cards/dudhwala-poster.png" alt="" width="840" height="440" loading="eager" decoding="async" /></figure>
          <figure className="poster-card poster-fakereview"><img src="/media/cards/fake-review-poster.png" alt="" width="840" height="440" loading="lazy" decoding="async" /></figure>
          <figure className="poster-card poster-salespilot"><img src="/media/cards/salespilot-poster.png" alt="" width="840" height="440" loading="lazy" decoding="async" /></figure>
          <figure className="poster-card poster-bingetime"><img src="/media/cards/bingetime-poster.png" alt="" width="840" height="440" loading="lazy" decoding="async" /></figure>
        </div>
      </div>
    </div>
  );
}
