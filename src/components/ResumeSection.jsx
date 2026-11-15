/**
 * ResumeSection — editorial resume card. Content mirrors the verified facts in
 * the portfolio's resume copy (EXPERIENCE, EDUCATION, CERTIFICATIONS). The
 * download button stays the only action; the PDF is unchanged on purpose.
 */
const TIMELINE = [
  {
    when: 'Nov 2025 to Mar 2026',
    who: 'Software Engineer Trainee',
    where: 'Digicyfr',
    context: 'Odoo ERP and Next.js',
    body: 'Customized Odoo ERP modules and business workflows. Next.js features, debugging, testing, API integration.',
  },
  {
    when: 'Jun 2025 to Sep 2025',
    who: 'Fullstack Developer Intern',
    where: 'Odin Tech',
    context: 'FastAPI and PostgreSQL',
    body: 'Built backend services and REST integrations in FastAPI and PostgreSQL. Next.js components, database optimization.',
  },
];

const EDUCATION = [
  { when: '2023 to 2025', who: 'MCA, Vidya Academy', body: 'Software engineering and applied AI.' },
  { when: '2020 to 2023', who: 'BCA, Christ College (Autonomous)', body: 'Programming, data structures, databases.' },
];

const CERTS = ['AWS Cloud Practitioner Essentials', 'ASAP AI and ML Developer', 'District-level winner, Young Innovators Programme'];

export default function ResumeSection() {
  return (
    <div className="resume reveal">
      <p className="resume-kicker"><i aria-hidden="true"></i> Resume</p>
      <h2 className="sec-title" id="resumeH">Track record.</h2>

      <div className="resume-grid">
        {/* Experience column */}
        <div className="resume-col">
          <h3 className="resume-col-title">Experience</h3>
          <ol className="tl">
            {TIMELINE.map((item) => (
              <li key={item.where}>
                <div className="tl-row">
                  <span className="tl-where">{item.where}</span>
                  <span className="tl-when">{item.when}</span>
                </div>
                <b className="tl-role">{item.who}</b>
                <small className="tl-cred">{item.context}</small>
                <p className="tl-p">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Education + certifications column */}
        <div className="resume-col">
          <h3 className="resume-col-title">Education</h3>
          <ol className="tl tl-compact">
            {EDUCATION.map((item) => (
              <li key={item.who}>
                <div className="tl-row">
                  <span className="tl-where">{item.who}</span>
                  <span className="tl-when">{item.when}</span>
                </div>
                {item.body && <p className="tl-p">{item.body}</p>}
              </li>
            ))}
          </ol>

          <h3 className="resume-col-title" style={{ marginTop: 26 }}>Certifications</h3>
          <ul className="cert-list">
            {CERTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h3 className="resume-col-title" style={{ marginTop: 26 }}>Toolkit</h3>
          <div className="toolkit">
            <div><b>AI and agents</b> LangGraph, LangChain, RAG, ChromaDB</div>
            <div><b>Backend and data</b> Python, FastAPI, PostgreSQL, Docker</div>
            <div><b>ML</b> scikit-learn, TF-IDF, logistic regression</div>
            <div><b>Cloud and tools</b> AWS Bedrock, Groq, Langfuse, Git</div>
          </div>
        </div>
      </div>

      <div className="resume-actions">
        <a className="btn btn-ink" href="/resume.pdf" download="Pranav-Lal-Resume.pdf">Download PDF</a>
        <a className="btn btn-paper" href="#contact">Get in touch</a>
      </div>
    </div>
  );
}
