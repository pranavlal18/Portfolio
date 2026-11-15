/**
 * HowIWork — replaces the generic About band with three editorial principles,
 * each anchored to a shipped project. No invented process, no
 * Three plain principles, each anchored to shipped work. Copy is factual;
 * no filler adjectives anywhere.
 * every claim below is backed by the corresponding /work/<slug> case page.
 */
export default function HowIWork() {
  return (
    <>
      <div className="reveal">
        <h2 className="sec-title" id="aboutH">How I approach engineering</h2>
        <p className="sec-sub">Three rules show up in every piece I ship. Each one comes from a project I built — not from a manifesto.</p>
      </div>

      <div className="principles">
        {/* 01 — Evaluate before claiming */}
        <article className="principle">
          <span className="principle-n" aria-hidden="true">01</span>
          <h3>Evaluate before claiming.</h3>
          <ol className="principle-list">
            <li><strong>Fake Review Detector.</strong> TF-IDF + Logistic Regression on ~40K labelled reviews — measured with 5-fold CV (86.7% / 86.5 F1) <em>before</em> anyone saw a prediction. Every prediction is logged to PostgreSQL for audit.</li>
            <li><strong>SalesPilot AI.</strong> Every LLM call is traced in Langfuse. A bad answer is a trace to read, not a guess to make.</li>
            <li><strong>This portfolio.</strong> Content contract tests run locally with every build; the six living cards render deterministically from code. CI wiring on merge is a known gap — noted, not hidden.</li>
          </ol>
          <a className="principle-link" href="/work/fake-review-detector">Open the case study →</a>
        </article>

        {/* 02 — Build systems, not screens */}
        <article className="principle">
          <span className="principle-n" aria-hidden="true">02</span>
          <h3>Build systems, not screens.</h3>
          <ol className="principle-list">
            <li><strong>Fisherman Safety Agent.</strong> Nine pipeline nodes fuse wave, wind, current, IMD alerts and a boat profile into GO / CAUTION / NO-GO — shipped as a full loop: data in, decision out, map UI and EN/ML voice advisory.</li>
            <li><strong>SalesPilot AI.</strong> Five steps — load, analyze, draft, review, save — with a human gate at step four and a versioned record at step five.</li>
            <li><strong>CodeRAG.</strong> Ingestion to cited answer in one flow: AST-aware Python chunking, per-repo ChromaDB collections, hybrid dense + BM25, cross-encoder rerank, LangGraph with multi-turn memory.</li>
          </ol>
          <a className="principle-link" href="/work/coderag">Open the case study →</a>
        </article>

        {/* 03 — Ship for the user */}
        <article className="principle">
          <span className="principle-n" aria-hidden="true">03</span>
          <h3>Ship for the user, not the demo.</h3>
          <ol className="principle-list">
            <li><strong>DudhWala.</strong> Route loop, GPS-tagged drop-offs and a credit ledger built for delivery drivers — offline-first, OTA updates, Sentry monitoring. Source project notes, not freshly re-verified — flagged unverified on the case page.</li>
            <li><strong>BingeTime.</strong> Offline-first Supabase cache, TMDb sync, six switchable themes, FlashList for long lists — for an evening, not for a pitch. Flagged unverified on the case page.</li>
            <li><strong>This portfolio.</strong> Drag-to-scroll rails, keyboard focus rings, reduced-motion poster swaps, and contrast choices measured against ink and paper — not decoration.</li>
          </ol>
          <a className="principle-link" href="/work/dudhwala">Open the case study →</a>
        </article>
      </div>
    </>
  );
}
