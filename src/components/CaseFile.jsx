import { Fragment } from 'react';

/**
 * CaseFile — the shared case-study page for one project.
 * Identity deliberately remains Paper Index: paper background, ink text, tang
 * accents, Fraunces voice, hard offset shadows.
 *
 * Props: a single `study` object (see src/content/caseStudies.js) with:
 * { slug, route, title, dek, year, role, status, githubUrl, liveUrl, poster,
 *   problem[], what[], architecture[{stage, detail}], decisions[], verified[], needsReview[] }
 *
 * Every section carries an accessible heading id; nothing renders prose that
 * cannot be read without JavaScript's modern API surface.
 */
export default function CaseFile({ study, nextStudy, onBack }) {
  if (!study) return null;

  const {
    slug, title, dek, year, role, status, githubUrl, liveUrl, poster,
    problem = [], what = [], architecture = [], decisions = [], verified = [], needsReview = [],
  } = study;

  return (
    <article className="case-file" data-slug={slug}>
      {/* ── Case masthead ─────────────────────────────────────── */}
      <header className="case-mast">
        <div className="case-crumbs">
          <a className="case-back" href="/#featured" onClick={(e) => { e.preventDefault(); onBack?.(); }}>← All work</a>
          <span className="case-slug" aria-hidden="true">{study.route}</span>
        </div>

        <p className="case-kicker"><span>{year}</span><i>·</i><span>{role}</span><i>·</i><span>{status}</span></p>
        <h1 className="case-title">{title}</h1>
        <p className="case-dek">{dek}</p>

        <div className="case-ctas">
          {githubUrl && (
            <a className="btn btn-ink" href={githubUrl} target="_blank" rel="noopener noreferrer">
              View on GitHub ↗
            </a>
          )}
          {liveUrl && (
            <a className="btn btn-tang" href={liveUrl} target="_blank" rel="noopener noreferrer">
              See it live →
            </a>
          )}
          <a className="btn btn-paper" href="/#featured" onClick={(e) => { e.preventDefault(); onBack?.(); }}>
            ← Back to the rail
          </a>
        </div>
      </header>

      {/* ── Lead figure: the Raea poster for this card ─────────── */}
      <figure className="case-figure" aria-label="Project artwork">
        <img
          src={poster}
          alt={`${title} — living card poster, rendered with Raea`}
          width="840"
          height="440"
          loading="eager"
          decoding="async"
        />
        <figcaption className="sr-only">{title} — editorial illustration rendered with Raea</figcaption>
      </figure>

      {/* ── THE PROBLEM ────────────────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-problem">
        <h2 id="sec-problem" className="case-h2">The problem</h2>
        {problem.map((p, i) => <p key={i} className="case-p">{p}</p>)}
      </section>

      {/* ── WHAT IT DOES ───────────────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-what">
        <h2 id="sec-what" className="case-h2">What it does</h2>
        <ul className="case-list">
          {what.map((w, i) => (
            <li key={i}><span className="case-num">{String(i + 1).padStart(2, '0')}</span><span>{w}</span></li>
          ))}
        </ul>
      </section>

      {/* ── ARCHITECTURE ───────────────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-arch">
        <h2 id="sec-arch" className="case-h2">Architecture</h2>
        <ol className="case-arch">
          {architecture.map((s, i) => (
            <Fragment key={i}>
              <li className="arch-step">
                <span className="arch-stage"><i>{i + 1}</i>{s.stage}</span>
                <span className="arch-detail">{s.detail}</span>
              </li>
              {i < architecture.length - 1 && <li className="arch-arrow" aria-hidden="true">→</li>}
            </Fragment>
          ))}
        </ol>
      </section>

      {/* ── ENGINEERING DECISIONS ──────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-decisions">
        <h2 id="sec-decisions" className="case-h2">Engineering decisions</h2>
        <ul className="case-list case-list-decisions">
          {decisions.map((d, i) => (
            <li key={i}><span className="case-num">D{i + 1}</span><span>{d}</span></li>
          ))}
        </ul>
      </section>

      {/* ── VERIFICATION ───────────────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-verified">
        <h2 id="sec-verified" className="case-h2">Verified</h2>
        {study.unverified && (
          <p className="case-unverified" role="note">
            <strong>Unverified claims.</strong> Copy taken from the project’s own notes; not re-checked against the app source. Marked for review.
          </p>
        )}
        <ul className="case-verified">
          {verified.map((v, i) => <li key={i}>{v}</li>)}
        </ul>
        {needsReview.length > 0 && (
          <aside className="case-review" aria-label="Content awaiting review">
            <p><strong>Needs review (not published):</strong></p>
            <ul>{needsReview.map((n, i) => <li key={i}>{n}</li>)}</ul>
          </aside>
        )}
      </section>

      {/* ── Next case ──────────────────────────────────────────── */}
      <footer className="case-footer">
        <a href="/#featured" onClick={(e) => { e.preventDefault(); onBack?.(); }}>← All work</a>
        {nextStudy && (
          <a className="case-next" href={nextStudy.route}>Next: {nextStudy.title} →</a>
        )}
      </footer>
    </article>
  );
}
