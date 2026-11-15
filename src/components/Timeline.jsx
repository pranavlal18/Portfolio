/**
 * Timeline — compact editorial timeline of verified history.
 * Every date, institution, company and scope below is taken from the portfolio's
 * own constants/index.js and resume.pdf content (EXPERIENCE / EDUCATION /
 * CERTIFICATIONS). No dates, titles or roles are invented.
 */
const TIMELINE = [
  {
    when: 'Nov 2025 — Mar 2026',
    where: 'Digicyfr',
    role: 'Software Engineer Trainee',
    detail: 'Odoo ERP modules and Next.js features across the stack; debugged and tested production issues; integrated REST APIs for reliable delivery.',
    tag: 'Trainee',
  },
  {
    when: 'Jun 2025 — Sep 2025',
    where: 'Odin Tech',
    role: 'Fullstack Developer Intern',
    detail: 'FastAPI + PostgreSQL backend services; Next.js features; database query optimization for faster load times.',
    tag: 'Intern',
  },
  {
    when: '2023 — 2025',
    where: 'Vidya Academy',
    role: 'MCA · CGPA 8.3',
    detail: 'Applied AI and software engineering; built LLM applications, RAG pipelines and agent systems throughout.',
    tag: 'Education',
  },
  {
    when: '2020 — 2023',
    where: 'Christ College',
    role: 'BCA · CGPA 7.6',
    detail: 'Foundations: programming, data structures, databases, and the habit of measuring.',
    tag: 'Education',
  },
];

export default function Timeline() {
  return (
    <>
      <div className="reveal">
        <h2 className="sec-title" id="experienceH">Experience &amp; education</h2>
        <p className="sec-sub">A compact timeline. Read it top-down — most recent first. Certifications live in the Résumé section below.</p>
      </div>

      <ol className="tl tl-compact reveal">
        {TIMELINE.map((item) => (
          <li key={item.where + item.when}>
            <div className="tl-row">
              <span className="tl-tag">{item.tag}</span>
              <span className="tl-where">{item.where}</span>
              <span className="tl-when">{item.when}</span>
            </div>
            <b className="tl-role">{item.role}</b>
            <p className="tl-body">{item.detail}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
