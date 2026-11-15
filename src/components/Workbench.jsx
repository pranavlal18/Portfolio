/**
 * Workbench — engineering notebook. Genuine experiments, not a content feed.
 * Today there is one verified entry: building the six Raea living project cards.
 * Everything claimable is verified or linked.
 *
 * Honest scope: one substantial entry beats five placeholder cards.
 */
export default function Workbench() {
  const process = [
    { step: '1', label: 'Compose', detail: 'React and TypeScript. 90 frames at 30 FPS. Deterministic and frame pure, so every value derives from the frame number.' },
    { step: '2', label: 'Render', detail: 'Raea, a Rust and Bevy GPU motion engine. Each composition is drawn procedurally. No external assets are burned in.' },
    { step: '3', label: 'Package', detail: 'Six MP4s at 840 by 440, roughly 3 MB in total, plus six PNG posters used as covers and reduced-motion fallbacks.' },
    { step: '4', label: 'Integrate', detail: 'Ordinary React renders the portfolio. Videos play only when a card approaches the viewport and pause off screen. Under reduced motion, posters swap in.' },
  ];

  return (
    <>
      <div className="reveal">
        <h2 className="sec-title" id="workbenchH">Workbench</h2>
        <p className="sec-sub">A running log of finished, verified experiments. One entry today. More will ship as they land.</p>
      </div>

      {/* ── Entry 01 — Living project cards ────────────────────────── */}
      <article className="wb-entry reveal" aria-labelledby="wb-entry-1">
        <header className="wb-entry-head">
          <span className="wb-entry-tag"><i aria-hidden="true" /> Experiment 01</span>
          <h3 className="wb-entry-title" id="wb-entry-1">Living project cards with Raea</h3>
          <p className="wb-entry-dek">Six editorial illustrations, one per project card, generated from code instead of drawn by hand. The question I wanted answered: can a GPU motion engine produce the artwork for every project card without a single hand-drawn pixel?</p>
        </header>

        {/* Rendering workflow — HTML and CSS diagram, not a screenshot */}
        <ol className="wb-flow">
          {process.map((s, i) => (
            <li className="wb-flow-step" key={s.step}>
              <span className="wb-flow-n" aria-hidden="true">{s.step}</span>
              <div>
                <b className="wb-flow-label">{s.label}</b>
                <p className="wb-flow-detail">{s.detail}</p>
              </div>
              {i < process.length - 1 && <span className="wb-flow-arrow" aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>

        {/* Contact sheet — the real artwork, already in the repo */}
        <div className="wb-sheet">
          <figure className="wb-cell">
            <img src="/media/cards/fisherman-320.webp" alt="Fisherman Safety Agent poster: a fishing boat on a teal paper sea, dashed sonar rings and an orange sweep, captioned 'the coast, sonar watch'" width="320" height="168" loading="lazy" />
            <figcaption>Fisherman<br />3 s at 840 by 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/coderag-320.webp" alt="CodeRAG poster: five sticky-note code blocks converging into a node tree feeding a CONTEXT panel labelled RERANK and AST" width="320" height="168" loading="lazy" />
            <figcaption>CodeRAG<br />3 s at 840 by 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/fake-review-320.webp" alt="Fake Review Detector poster: a review card with hype phrases feeding a TF-IDF bar panel with FAKE and ORIGINAL buttons" width="320" height="168" loading="lazy" />
            <figcaption>Fake Review<br />3 s at 840 by 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/salespilot-320.webp" alt="SalesPilot AI poster: a lead card marked QUALIFY beside a five-step staging rail feeding an OUTREACH document" width="320" height="168" loading="lazy" />
            <figcaption>SalesPilot AI<br />3 s at 840 by 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/dudhwala-320.webp" alt="DudhWala poster: a dashed delivery route across a paper map with milk bottles on the way, captioned 'shop to door'" width="320" height="168" loading="lazy" />
            <figcaption>DudhWala<br />3 s at 840 by 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/bingetime-320.webp" alt="BingeTime poster: three overlapping cards, MOVIES, SHOWS and DISCOVER, tagged 6 THEMES and OFFLINE" width="320" height="168" loading="lazy" />
            <figcaption>BingeTime<br />3 s at 840 by 440</figcaption>
          </figure>
        </div>

        {/* Editorial details */}
        <div className="wb-details">
          <div className="wb-detail-col">
            <h4>How it works</h4>
            <ul>
              <li>Each card is a self-contained <code>.tsx</code> motion composition living outside this repo. Everything visible is drawn in code: dotted paper backgrounds, dashed sonar rings and delivery routes, flat paper-cut shapes. No image assets are burned in.</li>
              <li>Every motion is a pure function of the frame number. Periodic sines where the loop wants them, clamped interpolations elsewhere. Look at any still frame and you can predict its neighbours.</li>
              <li>All six render to MP4 with the <code>raea</code> CLI. Posters are single frames picked at the most readable moment of each composition.</li>
              <li>Visitors see the poster as the cover. Videos play only in normal-motion mode, and they do not mount at all under <code>prefers-reduced-motion</code>.</li>
            </ul>
          </div>
          <div className="wb-detail-col">
            <h4>Technical decisions and limits</h4>
            <ul>
              <li><strong>Nothing shipped alongside the compositions.</strong> Intermediate render files stay in <code>out/cards</code>. <code>public/media/cards</code> ships only the final MP4s and posters, both in the repo.</li>
              <li><strong>Two constraints kept the system simple.</strong> 840 by 440 every time, one set of CSS coordinates, and deterministic, frame pure motion with no ambient state, no drift and no seams.</li>
              <li><strong>The video is never the source of truth.</strong> The poster is. Under reduced motion, React renders the poster and the videos never mount.</li>
              <li><strong>Limitation.</strong> Six MP4s served as static files total about 3 MB. Fine for a portfolio view. On a tight byte budget this only works because there are exactly six. A fourth row of cards would break the budget.</li>
            </ul>
          </div>
        </div>

        <div className="wb-learned">
          <h4>What I learned</h4>
          <p>Making a deterministic, frame pure illustration system is mostly discipline. Every value derives from the frame count. No ambient state. No random seeds. The editorial result came from restraint: flat paper cut shapes, a two colour accent system, one orange highlight per card. Raea is a genuine shortcut, but only when you skip the temptation to make everything 3D on day one.</p>
        </div>

        <div className="wb-foot">
          <p className="wb-foot-note"><strong>Media footprint.</strong> 3.66 MB across six MP4s and six posters. <strong>Resolution.</strong> 840 by 440. <strong>Duration.</strong> 3 s. <strong>Rate.</strong> 30 FPS. <strong>Frames.</strong> 90 each. <strong>Technique.</strong> Frame pure, deterministic motion with no external assets baked in.</p>
          <a className="wb-link" href="/work/coderag">The code index card</a>
        </div>
      </article>
    </>
  );
}
