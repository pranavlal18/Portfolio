/**
 * Workbench — engineering notebook. Documenting genuine experiments, not a
 * content feed. Today there is one verified entry: building the six Raea
 * living project cards. Everything claimable is verified or linked.
 *
 * Honest scope: one substantial entry beats five placeholder cards.
 */
export default function Workbench() {
  const process = [
    { step: '1', label: 'Compose', detail: 'React + TypeScript. 90 frames at 30 FPS. Deterministic and frame-pure — every value derives from the frame number.' },
    { step: '2', label: 'Render', detail: 'Raea — a Rust/Bevy GPU motion engine. Each composition is drawn procedurally; no external assets burned in.' },
    { step: '3', label: 'Package', detail: 'Six MP4s at 840 × 440 (≈3 MB across all six) and six PNG posters as fallback/cover images.' },
    { step: '4', label: 'Integrate', detail: 'Ordinary React renders the portfolio; the videos are lazy-loaded and swapped for posters under prefers-reduced-motion.' },
  ];

  return (
    <>
      <div className="reveal">
        <h2 className="sec-title" id="workbenchH">Workbench</h2>
        <p className="sec-sub">A running log of one verified experiment — how I build and wire motion into real projects. There is one entry today. More will ship as they are finished.</p>
      </div>

      {/* ── Entry 01 — Living project cards ────────────────────────── */}
      <article className="wb-entry reveal" aria-labelledby="wb-entry-1">
        <header className="wb-entry-head">
          <span className="wb-entry-tag"><i aria-hidden="true" /> Experiment 01</span>
          <h3 className="wb-entry-title" id="wb-entry-1">Living project cards with Raea</h3>
          <p className="wb-entry-dek">Six editorial illustrations — one per project card — generated from code instead of drawn by hand. The question: can a GPU motion engine produce the artwork for every project card without a single hand-drawn pixel?</p>
        </header>

        {/* Rendering workflow — HTML/CSS diagram, not a screenshot */}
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
            <img src="/media/cards/fisherman-320.webp" alt="Fisherman Safety Agent poster — a fishing boat on a teal paper sea with dashed sonar rings and an orange sweep, captioned 'the coast · sonar watch'" width="840" height="440" loading="lazy" />
            <figcaption>Fisherman<br />3 s · 840 × 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/coderag-320.webp" alt="CodeRAG poster — five sticky-note code blocks converging into a node tree feeding a CONTEXT panel labelled RERANK and AST" width="840" height="440" loading="lazy" />
            <figcaption>CodeRAG<br />3 s · 840 × 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/fake-review-320.webp" alt="Fake Review Detector poster — a review card with hype phrases (AMAZING!!, MUST BUY, FREE MONEY) feeding a TF-IDF bar panel with FAKE and ORIGINAL buttons, labelled 5× CV and LR" width="840" height="440" loading="lazy" />
            <figcaption>Fake Review<br />3 s · 840 × 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/salespilot-320.webp" alt="SalesPilot AI poster — a lead card marked QUALIFY beside a five-step staging rail (LOAD, ANALYZE, DRAFT, REVIEW, SAVE) feeding an OUTREACH document marked LANGFUSE and 5-STEP" width="840" height="440" loading="lazy" />
            <figcaption>SalesPilot AI<br />3 s · 840 × 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/dudhwala-320.webp" alt="DudhWala poster — a dashed delivery route across a paper map from a shop to door stops, with milk bottles on the path, labelled GPS and OTA, captioned 'shop to door'" width="840" height="440" loading="lazy" />
            <figcaption>DudhWala<br />3 s · 840 × 440</figcaption>
          </figure>
          <figure className="wb-cell">
            <img src="/media/cards/bingetime-320.webp" alt="BingeTime poster — three overlapping cards: MOVIES (teal, sun over mountains), SHOWS (tang, wifi arc), DISCOVER (yellow, sun), tagged 6 THEMES and OFFLINE, captioned 'track everything you watch'" width="840" height="440" loading="lazy" />
            <figcaption>BingeTime<br />3 s · 840 × 440</figcaption>
          </figure>
        </div>

        {/* Editorial details */}
        <div className="wb-details">
          <div className="wb-detail-col">
            <h4>How it works</h4>
            <ul>
              <li>Each card is a self-contained <code>.tsx</code> motion composition living outside this repo. Everything visible is drawn in code — dotted paper backgrounds, dashed sonar rings and delivery routes, flat paper-cut shapes, no image assets burned in.</li>
              <li>Every motion is a pure function of the frame number — periodic sines where the loop wants them, clamped interpolations elsewhere. Look at any still frame and you can predict its neighbours.</li>
              <li>All six render to MP4 via the <code>raea</code> CLI; posters are single frames picked at the most readable moment in each composition.</li>
              <li>Visitors see the <em>poster</em> as the cover. Videos autoplay only in normal-motion mode and don't mount at all under <code>prefers-reduced-motion</code>.</li>
            </ul>
          </div>
          <div className="wb-detail-col">
            <h4>Technical decisions &amp; limits</h4>
            <ul>
              <li><strong>Nothing shipped alongside the compositions</strong> — intermediate render files stay in <code>out/cards</code>; <code>public/media/cards</code> ships only the final MP4s and posters, both in-repo.</li>
              <li><strong>Two constraints kept the system simple:</strong> 840 × 440 every time (one shared set of CSS coordinates), and deterministic, frame-pure motion (no ambient state, no drift, no seams).</li>
              <li><strong>The video is never the source of truth</strong> — the poster is. Under reduced-motion, React renders the poster and the videos don't mount at all.</li>
              <li><strong>Limitation:</strong> six MP4s served as static files are ~3 MB total — fine for a portfolio view. On a tight byte budget (slow connections, metered plans) that budget only works because there are exactly six. Adding a fourth row of cards would hit the limit.</li>
            </ul>
          </div>
        </div>

        <div className="wb-learned">
          <h4>What I learned</h4>
          <p>Making a deterministic, frame-pure illustration system is mostly discipline: every value derives from frame count; no ambient state; no random seeds. The editorial result came from restraint — flat paper-cut shapes, a two-colour accent system, one orange highlight per card. The tooling foundry works, but only when you skip the temptation to make everything 3D on day one.</p>
        </div>

        <div className="wb-foot">
          <p className="wb-foot-note"><strong>Media footprint:</strong> 3.66 MB across six MP4s + six posters. <strong>Resolution:</strong> 840 × 440. <strong>Duration:</strong> 3 s. <strong>Rate:</strong> 30 FPS. <strong>Frames:</strong> 90 each. <strong>Technique:</strong> frame-pure, deterministic, periodic motion; no external assets baked in.</p>
          <a className="wb-link" href="/work/coderag">The code index card →</a>
        </div>
      </article>
    </>
  );
}
