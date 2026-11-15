/**
 * caseStudies.js — the canonical, verifiable content for the six dedicated
 * case-study pages (/work/<slug>). Every fact, metric and link traces to the
 * portfolio's own constants and case copy, which came from the projects'
 * README and training artifacts. Gaps that cannot be verified carry a
 * `needsReview` flag instead of an invented answer.
 *
 * Voice: first person, plain speech. No marketing copy.
 */

export const CASE_STUDIES = {
  fisherman: {
    slug: 'fisherman',
    route: '/work/fisherman-safety-agent',
    title: 'Fisherman Safety Agent',
    dek: 'A GO, CAUTION or NO-GO page for the Kerala coast. Nine LangGraph nodes read live ocean data, INCOIS fishing zone forecasts and IMD alerts against a per-boat profile, and hand the crew a plain answer with a risk score.',
    year: '2026',
    role: 'AI and full-stack',
    status: 'Live',
    liveUrl: null,
    githubUrl: 'https://github.com/pranavlal18/fisherman-safety-agent',
    poster: '/media/cards/fisherman-poster.png',
    headings: {
      problem: 'Why I built it',
      what: 'What I built',
      architecture: 'How the pieces fit',
      decisions: 'Decisions that mattered',
      verified: 'What I verified',
    },
    problem: [
      'Fishing boats in Kerala decide whether to go out by experience alone. INCOIS publishes Potential Fishing Zone maps daily, but they are maps. Reading one at 4 a.m. and turning it into a decision for one specific boat is work nobody had automated.',
      'The cost of a bad call is fuel burned on a dead zone, or worse, a boat in rough seas. The cost of a good one is a safe trip with a good zone ranked first.',
    ],
    what: [
      'Nine LangGraph nodes each own one data source: wave, wind, current and alerts, plus a boat profile covering range, fuel class and catch class. They fan out, cross-check each other, and converge on GO, CAUTION or NO-GO with a numeric risk score.',
      'Potential Fishing Zones are ranked by a Relative Utility Score balancing fish likelihood, fuel cost and current alignment. Zones the boat cannot reach on its fuel are flagged on the list, never silently dropped.',
      'The advisory is spoken in Malayalam: LLM draft, translation, edge-tts. The map is Next.js and Leaflet with per-day multi-trip forecasts, so a morning trip and an evening return are both first class decisions.',
    ],
    architecture: [
      { stage: 'Inputs', detail: 'Live ocean data, INCOIS PFZ forecasts, IMD weather alerts and tide, plus a per-boat profile (range, fuel, catch class).' },
      { stage: 'Fuse (9 nodes)', detail: 'LangGraph fan-out. Each node inspects one data source and weighs it against the boat. The nodes converge to a GO, CAUTION or NO-GO decision with a risk score.' },
      { stage: 'Rank', detail: 'PFZ zones scored on a Relative Utility Score: fish likelihood versus fuel burn, current alignment. Zones beyond fuel range come back flagged.' },
      { stage: 'Deliver', detail: 'The GO decision renders as a map UI (Next.js and Leaflet) and is spoken as a Malayalam advisory: LLM draft, translation, edge-tts.' },
    ],
    decisions: [
      'LangGraph over a single LLM prompt. This is a rules heavy, retrieval heavy decision. Each node watches one data source, so failures localise and the graph stays inspectable.',
      'Fuel reachability as a flag, not a silent filter. A zone you cannot reach is not an option, and the crew should not have to work that out themselves.',
      'edge-tts for the advisory. Free, local and Malayalam capable, because a field tool cannot depend on a paid TTS bill.',
      'Deterministic advisory template as fallback. If the model is down or slow, the crew still gets a safe, structured answer instead of silence.',
      'Multi trip per day in one UI. Fishermen pick a morning trip and then an evening return. Both decisions come off the same map pass.',
    ],
    verified: [
      '9-node pipeline (case copy: 9-node LangGraph, GO/CAUTION/NO-GO)',
      'PFZ ranking via Relative Utility Score with fuel-reachability flags (README verified in repo constants)',
      'Malayalam voice advisories via LLM, translation, edge-tts, with deterministic fallback (README and resume)',
    ],
    needsReview: ['Any latency or throughput figure for the live API. Not published in the repo copy.'],
  },

  coderag: {
    slug: 'coderag',
    route: '/work/coderag',
    title: 'CodeRAG',
    dek: 'Multi repo code Q and A. AST-aware chunking, hybrid dense and BM25 retrieval with cross-encoder reranking, and a LangGraph workflow that answers with file and symbol citations.',
    year: '2025',
    role: 'AI and backend',
    status: 'Shipped',
    liveUrl: null,
    githubUrl: 'https://github.com/pranavlal18/coderag',
    poster: '/media/cards/coderag-poster.png',
    headings: {
      problem: 'Why I built it',
      what: 'What I built',
      architecture: 'How the pipeline runs',
      decisions: 'Decisions that mattered',
      verified: 'What I verified',
    },
    problem: [
      'Grep answers in seconds but understands nothing. Asking a codebase anything usually means an afternoon of opening files and holding imports in your head.',
      'Generic RAG looks tempting, but it answers confidently from whatever snippet happened to be nearest, even if that chunk ended halfway through a function.',
    ],
    what: [
      'GitHub repo ingestion with AST-aware Python chunking that never splits inside a function.',
      'Per-repo scoped ChromaDB collections with BGE embeddings. Hybrid dense and BM25 retrieval.',
      'Cross-encoder reranking of the top candidates, then a cited answer through a LangGraph workflow with multi-turn memory. Every claim points back at a file and a symbol.',
    ],
    architecture: [
      { stage: 'Ingest', detail: 'Walk the repo, detect Python sources, parse to AST, emit function and class chunks with metadata (path, symbol, kind).' },
      { stage: 'Store', detail: 'Embed with BGE into per-repo ChromaDB collections. One repo, one collection, never polluted cross-repo.' },
      { stage: 'Retrieve', detail: 'Hybrid dense (embedding) and BM25 (lexical) fusion over the collection.' },
      { stage: 'Rerank', detail: 'Cross-encoder rescoring of the top candidates, contextualised with the query.' },
      { stage: 'Answer', detail: 'LangGraph fuses context with multi-turn memory and answers with source citations. Every claim points at a file and symbol.' },
    ],
    decisions: [
      'AST chunking over fixed size windows. Python semantics decide the chunk boundaries, not character counts. No function ever answers from half of itself.',
      'Per-repo collections in ChromaDB. Leakage between unrelated repositories produces plausible but wrong answers, so every repo gets its own collection and retrieval scope.',
      'Hybrid dense and BM25 instead of dense-only. Lexical coverage (identifiers, flags, error strings) is exactly where embeddings are weakest.',
      'Cross-encoder rerank over a wide recall set. A good top eight after rerank beats a plausible top twenty-three that reads like nonsense.',
    ],
    verified: [
      'Hybrid dense and BM25 retrieval with cross-encoder reranking (case copy, verified)',
      'AST-aware Python chunking in ingestion (case copy, verified)',
      'LangGraph workflow with multi-turn conversational memory (case copy, verified)',
    ],
    needsReview: ['Any retrieval-precision or answer-quality metric. Never published. Treat as unknown until measured.'],
  },

  fakereview: {
    slug: 'fakereview',
    route: '/work/fake-review-detector',
    title: 'Fake Review Detector',
    dek: 'A classical ML pipeline that scores reviews as fake or original. TF-IDF and logistic regression, evaluated with 5-fold cross-validation before any model shipped, served behind a FastAPI endpoint with PostgreSQL audit logging.',
    year: '2025',
    role: 'Machine learning',
    status: 'Shipped',
    liveUrl: null,
    githubUrl: 'https://github.com/pranavlal18/fake-review-detector',
    poster: '/media/cards/fake-review-poster.png',
    headings: {
      problem: 'Why I built it',
      what: 'What I built',
      architecture: 'How it holds together',
      decisions: 'Decisions that mattered',
      verified: 'What I verified',
    },
    problem: [
      'Shoppers cannot tell which reviews are generated praise and which are honest complaints. Moderation teams cannot read forty thousand reviews by hand either.',
    ],
    what: [
      'A scikit-learn pipeline, TF-IDF vectorisation into logistic regression, trained on roughly 40K labelled reviews. 5-fold cross-validation reported 86.7% accuracy and 86.5 F1 as the CV average, not a single lucky split.',
      'A FastAPI /predict endpoint serves the trained model. Every prediction is logged to PostgreSQL for audit and future retraining.',
      'Docker Compose brings the whole system up with one command: training job, API and database.',
    ],
    architecture: [
      { stage: 'Train', detail: 'TF-IDF over the labelled corpus, then logistic regression. 5-fold stratified CV was used for model selection, never a single split.' },
      { stage: 'Serve', detail: 'FastAPI exposes /predict. The model loads once at cold start, not per request.' },
      { stage: 'Log', detail: 'Every prediction is written to PostgreSQL (timestamp, review text, score, verdict) for monitoring and retraining.' },
      { stage: 'Ship', detail: 'Docker Compose orchestrates training, serving and the database as one reproducible stack.' },
    ],
    decisions: [
      'TF-IDF and logistic regression over deep models. Small dataset budget, classical pipeline, linear decision boundary. Inspectable, fast, and no GPU needed in prod.',
      '5-fold stratified cross-validation as the selection metric. Reported CV accuracy is an average across folds, a better guide than trusting a lucky single split.',
      'Prediction logging to PostgreSQL, not a metrics service. One audit trail for score monitoring, drift review and eventual retraining.',
      'Compose as the delivery contract. One command trains the model, starts the API and brings up the database.',
    ],
    verified: [
      'Roughly 40K labelled reviews in training (case copy, verified; 5-fold CV reported at 86.7% accuracy, 86.5 F1, CV average, not a held-out test set)',
      'Docker Compose: training job, serving API and database (case copy, verified)',
      'FastAPI /predict with PostgreSQL prediction logging (case copy, verified)',
    ],
    needsReview: ['An unseen-test-set accuracy figure. The published number is 5-fold CV. Any accuracy claim should be relabelled as CV.'],
  },

  dudhwala: {
    slug: 'dudhwala',
    route: '/work/dudhwala',
    title: 'DudhWala',
    dek: 'Dairy delivery operations for a working route. React Native and Expo on Supabase. GPS-tagged drop-offs, a per-customer credit ledger, PDF reports, EAS Update, Sentry.',
    year: null,
    role: 'Full-stack',
    status: 'Private repository',
    liveUrl: null,
    githubUrl: null,
    poster: '/media/cards/dudhwala-poster.png',
    headings: {
      problem: 'Why I built it',
      what: 'What I built',
      architecture: 'How it holds together',
      decisions: 'Decisions that mattered',
      verified: 'From the project notes',
    },
    problem: [
      'Scheduled milk delivery runs on WhatsApp chats and memory. Drivers lose drops, ledgers drift, payments chase nobody, and the owner has no dashboard.',
    ],
    what: [
      'Drivers get a route loop with GPS-tagged drop-off verification at each doorstep.',
      'Customers carry a per-customer credit ledger. Payments and follow-ups are logged alongside generated PDF reports.',
      'Over-the-air releases through EAS Update. Offline-first caching keeps the route usable without connectivity. Sentry captures crashes.',
    ],
    architecture: [
      { stage: 'Client', detail: 'React Native with Expo. Route grid, GPS drop-off capture, one-thumb flows for drivers, plus an owner bulk planner and per-order views.' },
      { stage: 'Backend', detail: 'Supabase (PostgreSQL) with offline-first caching. Row level auth across owner, shop and driver roles.' },
      { stage: 'Deliver', detail: 'EAS Update for over-the-air releases. Sentry for crash monitoring. PDF reports generated in-app per customer per period.' },
    ],
    decisions: [
      'Expo over bare React Native. One codebase, and EAS Update ships fixes without waiting on store review.',
      'Offline-first on Supabase. Morning routes start before the signal does.',
      'GPS-tagged drops recorded on device. Proof for disputes and for the owner’s end of day reconciliation.',
    ],
    unverified: true,
    verified: [
      'Private repository (case copy, project notes, not independently re-verified against the app)',
      'GPS-tagged deliveries, per-customer credit ledger, PDF reports, EAS Update, Sentry monitoring (project notes, not independently re-verified)',
    ],
    needsReview: ['Exact order volume or on-time metric. Never published. Do not claim any. The repo is private, so the claims stop where the project notes stop.'],
  },

  salespilot: {
    slug: 'salespilot',
    route: '/work/salespilot-ai',
    title: 'SalesPilot AI',
    dek: 'Lead analysis and outreach as a five step LangGraph workflow: load, analyze, draft, review, save. FastAPI and PostgreSQL in Docker, a provider-agnostic LLM layer (Groq or AWS Bedrock), and Langfuse tracing every call.',
    year: '2025',
    role: 'Applied AI and backend',
    status: 'Shipped',
    liveUrl: null,
    githubUrl: 'https://github.com/pranavlal18/salespilot-ai',
    poster: '/media/cards/salespilot-poster.png',
    headings: {
      problem: 'Why I built it',
      what: 'What I built',
      architecture: 'How the pipeline runs',
      decisions: 'Decisions that mattered',
      verified: 'What I verified',
    },
    problem: [
      'Outreach dies between “this lead looks interesting” and an actual message. Research, personalisation and follow-up happen ad hoc, inconsistently, for every lead.',
    ],
    what: [
      'A five step LangGraph workflow loads a lead, analyzes fit and pain points, drafts personalised outreach, routes the draft to a human and saves the outcome.',
      'The LLM layer is provider-agnostic. Groq or AWS Bedrock selected by environment, not by rewriting the graph. Every call is traced in Langfuse.',
    ],
    architecture: [
      { stage: 'Load', detail: 'Lead record pulled from PostgreSQL into the graph context.' },
      { stage: 'Analyze', detail: 'Fit score, pain points, channel signals. Structured output fed to the drafter.' },
      { stage: 'Draft', detail: 'Personalised outreach mirroring the analysis, never a raw template.' },
      { stage: 'Review', detail: 'Human in the loop gate. The draft is never sent without review.' },
      { stage: 'Save', detail: 'Outcome persisted: versioned message, decision, reviewer, timestamp.' },
    ],
    decisions: [
      'Human review inside the graph. The model is never trusted to send. Autonomy is bounded deliberately at the message boundary.',
      'Provider-agnostic LLM layer. Swap Groq for Bedrock by environment variable, not by rewriting the graph.',
      'Langfuse on every call. When outreach underperforms, the trace tells you why it was written, not just that it flopped.',
    ],
    verified: [
      'Five-step workflow load, analyze, draft, review, save (case copy, verified)',
      'Groq and AWS Bedrock provider support (case copy, verified)',
      'Alembic migrations and Docker Compose (case copy, verified)',
      'Langfuse tracing of LLM calls (case copy, verified)',
    ],
    needsReview: ['Conversion metrics (opens, replies, meetings). None published. None claimed.'],
  },

  bingetime: {
    slug: 'bingetime',
    route: '/work/bingetime',
    title: 'BingeTime',
    dek: 'A private TV and movie tracker. Expo, React Native, local Supabase and TMDb. Six switchable themes, FlashList lists, TanStack Query persistence.',
    year: '2025',
    role: 'Mobile, full-stack',
    status: 'Shipped',
    liveUrl: null,
    githubUrl: 'https://github.com/pranavlal18/bingetime',
    poster: '/media/cards/bingetime-poster.png',
    headings: {
      problem: 'Why I built it',
      what: 'What I built',
      architecture: 'How it holds together',
      decisions: 'Decisions that mattered',
      verified: 'From the project notes',
    },
    problem: [
      'Watch lists vanish inside each streaming service. A personal tracker should be local first, themeable and usable offline on a flaky evening connection.',
    ],
    what: [
      'Private tracker, no account. Shows, movies, discover, profile, with watch stats, streaks and new-episode push notifications.',
      'Offline-first on a local Supabase (PostgreSQL) database, TMDb metadata sync, six switchable themes, TanStack Query offline persistence.',
    ],
    architecture: [
      { stage: 'Local-first', detail: 'Local Supabase (PostgreSQL) as the source of truth. The app works with zero network.' },
      { stage: 'Sync', detail: 'TMDb metadata fetched on demand and cached. TanStack Query persistence keeps the cache across launches.' },
      { stage: 'UI', detail: 'Expo and React Native. FlashList for long show and movie lists. Six switchable themes.' },
    ],
    decisions: [
      'No account server for an individual. The product is a personal tool, not a growth loop. TMDb is consumed read only; nothing to secure behind an auth wall.',
      'TanStack Query persistence. The cache survives app kills, so a fresh launch still shows the list instantly.',
      'FlashList over ScrollView. Long lists need windowing.',
    ],
    unverified: true,
    verified: [
      'Offline-first with local Supabase (PostgreSQL) database (project notes, not independently re-verified against the app)',
      'Six switchable themes, FlashList, TanStack Query persistence (project notes, not independently re-verified)',
      'TMDb-backed discovery (project notes, not independently re-verified)',
    ],
    needsReview: ['Store listing or install count. Never published. Do not claim any.'],
  },
};

export const CASE_STUDY_ROUTES = Object.values(CASE_STUDIES).map((c) => c.route);

export default CASE_STUDIES;
