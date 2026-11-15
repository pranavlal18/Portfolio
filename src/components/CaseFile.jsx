import { Fragment } from 'react';

/**
 * CaseFile — the shared case-study page for one project.
 * Paper Index identity, centered 1120px container, two-column composition on
 * desktop (problem and what I built side by side), single column on mobile.
 *
 * Props: a single `study` object (see src/content/caseStudies.js) with:
 * { slug, route, title, dek, year, role, status, githubUrl, liveUrl, poster,
 *   headings?, problem[], what[], architecture[{stage, detail}], decisions[],
 *   verified[], needsReview[], unverified? }
 *
 * Every section carries an accessible heading id; the prerendered static HTML
 * in scripts/prerender.mjs uses the same headings and layout rules.
 */
const DEFAULT_HEADINGS = {
  problem: 'Why I built it',
  what: 'What I built',
  architecture: 'How the pieces fit',
  decisions: 'Decisions that mattered',
  verified: 'What I verified',
};

export default function CaseFile({ study, nextStudy, onBack }) {
  if (!study) return null;

  const {
    slug, title, dek, year, role, status, githubUrl, liveUrl, poster,
    problem = [], what = [], architecture = [], decisions = [], verified = [],
  } = study;
  const H = { ...DEFAULT_HEADINGS, ...(study.headings ?? {}) };

  return (
    <article className="case-file" data-slug={slug}>
      {/* ── Case masthead ─────────────────────────────────────── */}
      <header className="case-mast">
        <p className="case-kicker">
          {year && <><span>{year}</span><i aria-hidden="true">,</i></>}
          <span>{role}</span>
          {status && <><i aria-hidden="true">,</i><span>{status}</span></>}
        </p>
        <h1 className="case-title">{title}</h1>
        <p className="case-dek">{dek}</p>

        <div className="case-ctas">
          {githubUrl && (
            <a className="btn btn-ink" href={githubUrl} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          )}
          {liveUrl && (
            <a className="btn btn-tang" href={liveUrl} target="_blank" rel="noopener noreferrer">
              See it live
            </a>
          )}
          <a className="btn btn-paper" href="/#featured" onClick={(e) => { e.preventDefault(); onBack?.(); }}>
            Back to the rail
          </a>
        </div>
      </header>

      {/* ── Lead figure: the Raea poster for this card ─────────── */}
      <figure className="case-figure">
        <img
          src={poster}
          alt={`${title}, editorial poster rendered with Raea`}
          width="840"
          height="440"
          loading="eager"
          decoding="async"
        />
      </figure>

      {/* ── Problem and what I built, side by side on desktop ───── */}
      <div className="case-cols">
        <section className="case-section case-col" aria-labelledby="sec-problem">
          <h2 id="sec-problem" className="case-h2">{H.problem}</h2>
          {problem.map((p, i) => <p key={i} className="case-p">{p}</p>)}
        </section>

        <section className="case-section case-col" aria-labelledby="sec-what">
          <h2 id="sec-what" className="case-h2">{H.what}</h2>
          <ul className="case-list case-list-tight">
            {what.map((w, i) => (
              <li key={i}><span className="case-num">{i + 1}</span><span>{w}</span></li>
            ))}
          </ul>
        </section>
      </div>

      {/* ── Architecture ───────────────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-arch">
        <h2 id="sec-arch" className="case-h2">{H.architecture}</h2>
        <ol className="case-arch">
          {architecture.map((s, i) => (
            <Fragment key={i}>
              <li className="arch-step">
                <span className="arch-stage"><i aria-hidden="true">{i + 1}</i>{s.stage}</span>
                <span className="arch-detail">{s.detail}</span>
              </li>
              {i < architecture.length - 1 && <li className="arch-arrow" aria-hidden="true">↓</li>}
            </Fragment>
          ))}
        </ol>
      </section>

      {/* ── Decisions ──────────────────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-decisions">
        <h2 id="sec-decisions" className="case-h2">{H.decisions}</h2>
        <ul className="case-list case-list-decisions">
          {decisions.map((d, i) => (
            <li key={i}><span className="case-num">D{i + 1}</span><span>{d}</span></li>
          ))}
        </ul>
      </section>

      {/* ── Verification ───────────────────────────────────────── */}
      <section className="case-section" aria-labelledby="sec-verified">
        <h2 id="sec-verified" className="case-h2">{H.verified}</h2>
        <ul className="case-verified">
          {verified.map((v, i) => <li key={i}>{v}</li>)}
        </ul>
      </section>

      {/* ── Next case ──────────────────────────────────────────── */}
      <footer className="case-footer">
        <a href="/#featured" onClick={(e) => { e.preventDefault(); onBack?.(); }}>All work</a>
        {nextStudy && (
          <a className="case-next" href={nextStudy.route}>Next: {nextStudy.title}</a>
        )}
      </footer>
    </article>
  );
}
