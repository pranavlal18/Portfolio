/**
 * Capabilities — dark "Technical Systems" band. Every line below traces to a
 * project on /work/<slug>; nothing here is aspiration. Grouped by engineering
 * practice so a reader can judge breadth honestly at a glance.
 *
 * Intentionally excluded — no project or resume evidence for any of these:
 * Django, LightGBM, Rust/JNI, MongoDB, Kubernetes, Redis, SQLite, JavaScript
 * frameworks beyond React/Next.js/Expo, Three.js, Tailwind.
 */
export default function Capabilities() {
  const groups = [
    {
      n: '01',
      name: 'Backend Engineering',
      tools: 'Python · FastAPI · SQLAlchemy · Alembic · PostgreSQL · Docker Compose',
      projects: [
        ['fake-review-detector', 'Fake Review Detector'],
        ['salespilot-ai', 'SalesPilot AI'],
        ['coderag', 'CodeRAG'],
      ],
    },
    {
      n: '02',
      name: 'Applied AI & Machine Learning',
      tools: 'LangGraph · RAG · hybrid dense + BM25 · TF-IDF · Logistic Regression · 5-fold CV',
      projects: [
        ['fisherman-safety-agent', 'Fisherman Safety Agent'],
        ['salespilot-ai', 'SalesPilot AI'],
        ['fake-review-detector', 'Fake Review Detector'],
      ],
    },
    {
      n: '03',
      name: 'Frontend Engineering',
      tools: 'React · Next.js · TypeScript · Expo · React Native · CSS',
      projects: [
        ['bingetime', 'BingeTime'],
        ['dudhwala', 'DudhWala'],
        ['fisherman-safety-agent', 'Safety Agent'],
      ],
    },
    {
      n: '04',
      name: 'Data & Storage',
      tools: 'PostgreSQL · ChromaDB · Supabase · per-repo scoped collections',
      projects: [
        ['coderag', 'CodeRAG'],
        ['dudhwala', 'DudhWala'],
        ['salespilot-ai', 'SalesPilot AI'],
      ],
    },
    {
      n: '05',
      name: 'Systems & Tooling',
      tools: 'Docker · Langfuse · Sentry · EAS Update · Git · Groq / Bedrock',
      projects: [
        ['salespilot-ai', 'SalesPilot AI'],
        ['dudhwala', 'DudhWala'],
        ['coderag', 'CodeRAG'],
      ],
    },
  ];

  return (
    <>
      <div className="reveal">
        <h2 className="sec-title" id="systemsH">Technical systems</h2>
        <p className="sec-sub">What I work with — and where you can see it. If a technology shows up here, a project on this site built it. If it doesn’t, it’s not claimed.</p>
      </div>

      <div className="systems reveal" aria-labelledby="systemsH">
        {/* Left — capability rows */}
        <ol className="sys-rows">
          {groups.map((g) => (
            <li className="sys-row" key={g.n}>
              <span className="sys-n">{g.n}</span>
              <div>
                <h3 className="sys-group">{g.name}</h3>
                <p className="sys-tools">{g.tools}</p>
                <p className="sys-projects">
                  {g.projects.map(([slug, label], i) => (
                    <span key={slug}>
                      <a href={`/work/${slug}`}>{label}</a>
                      {i < g.projects.length - 1 && <span aria-hidden="true"> · </span>}
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Right — CodeRAG pipeline diagram, dark editorial */}
        <aside className="sys-diagram" aria-label="CodeRAG pipeline diagram">
          <header className="sys-diagram-head">
            <span className="sys-diagram-kicker">CodeRAG — verified flow</span>
            <h4>From repo to cited answer</h4>
          </header>

          <svg viewBox="0 0 560 224" role="img" aria-label="Pipeline: GitHub repo to AST chunking to BGE embeddings to per-repo ChromaDB to dense+BM25 fusion to cross-encoder rerank to cited answer">
            {/* connector arrows */}
            <g stroke="#FF5C1F" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 92 64 L 118 64" />
              <path d="M 238 64 L 264 64" />
              <path d="M 384 64 L 410 64" />
              <path d="M 92 160 L 118 160" />
              <path d="M 238 160 L 264 160" />
              <path d="M 384 160 L 410 160" />
            </g>
            {/* arrowheads */}
            <g fill="#FF5C1F">
              <path d="M 122 60 L 132 64 L 122 68 Z" />
              <path d="M 268 60 L 278 64 L 268 68 Z" />
              <path d="M 414 60 L 424 64 L 414 68 Z" />
              <path d="M 122 156 L 132 160 L 122 164 Z" />
              <path d="M 268 156 L 278 160 L 268 164 Z" />
              <path d="M 414 156 L 424 160 L 414 164 Z" />
            </g>
            {/* nodes */}
            <g fontFamily="Inter, system-ui, sans-serif" fontSize="13" fontWeight="600" fill="#F6F1E5">
              <rect x="8" y="36" width="84" height="56" rx="8" fill="#22211B" stroke="#3A382E" strokeWidth="2"/>
              <text x="50" y="61" textAnchor="middle">GitHub</text>
              <text x="50" y="80" textAnchor="middle" fontSize="11" fill="#B9B4A2">ingest</text>

              <rect x="154" y="36" width="84" height="56" rx="8" fill="#22211B" stroke="#3A382E" strokeWidth="2"/>
              <text x="196" y="61" textAnchor="middle">AST</text>
              <text x="196" y="80" textAnchor="middle" fontSize="11" fill="#B9B4A2">chunk</text>

              <rect x="300" y="36" width="84" height="56" rx="8" fill="#22211B" stroke="#3A382E" strokeWidth="2"/>
              <text x="342" y="61" textAnchor="middle">BGE</text>
              <text x="342" y="80" textAnchor="middle" fontSize="11" fill="#B9B4A2">embed</text>

              <rect x="446" y="36" width="98" height="56" rx="8" fill="#22211B" stroke="#FF5C1F" strokeWidth="2.5"/>
              <text x="495" y="61" textAnchor="middle">Chroma</text>
              <text x="495" y="80" textAnchor="middle" fontSize="11" fill="#B9B4A2">per repo</text>

              <rect x="8" y="132" width="84" height="56" rx="8" fill="#22211B" stroke="#3A382E" strokeWidth="2"/>
              <text x="50" y="157" textAnchor="middle">Hybrid</text>
              <text x="50" y="176" textAnchor="middle" fontSize="11" fill="#B9B4A2">dense+BM25</text>

              <rect x="154" y="132" width="84" height="56" rx="8" fill="#22211B" stroke="#3A382E" strokeWidth="2"/>
              <text x="196" y="157" textAnchor="middle">Rerank</text>
              <text x="196" y="176" textAnchor="middle" fontSize="11" fill="#B9B4A2">cross-enc</text>

              <rect x="300" y="132" width="84" height="56" rx="8" fill="#22211B" stroke="#FF5C1F" strokeWidth="2.5"/>
              <text x="342" y="157" textAnchor="middle">Answer</text>
              <text x="342" y="176" textAnchor="middle" fontSize="11" fill="#B9B4A2">cited</text>

              <rect x="446" y="132" width="98" height="56" rx="8" fill="#17150F" stroke="#3A382E" strokeWidth="2"/>
              <text x="495" y="157" textAnchor="middle" fill="#FF5C1F">LangGraph</text>
              <text x="495" y="176" textAnchor="middle" fontSize="11" fill="#B9B4A2">multi-turn</text>
            </g>
          </svg>

          <a className="sys-link" href="/work/coderag">Read the CodeRAG case study →</a>
        </aside>
      </div>
    </>
  );
}
