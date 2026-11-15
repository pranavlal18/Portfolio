/**
 * Timeline — compact editorial timeline of verified history.
 * Every date, institution, company and scope is taken from the portfolio's
 * own constants and the resume PDF. No dates, titles or roles are invented.
 */
const TIMELINE = [
  {
    when: 'Nov 2025 to Mar 2026',
    where: 'Digicyfr',
    role: 'Software Engineer Trainee',
    detail: 'Built and customized Odoo ERP modules and business workflows. Worked on Next.js features across the stack. Helped debug, test and integrate REST APIs.',
    tag: 'Trainee',
  },
  {
    when: 'Jun 2025 to Sep 2025',
    where: 'Odin Tech',
    role: 'Fullstack Developer Intern',
    detail: 'Built backend services with FastAPI and PostgreSQL. Developed Next.js components. Optimized database queries for faster load times.',
    tag: 'Intern',
  },
  {
    when: '2023 to 2025',
    where: 'Vidya Academy',
    role: 'MCA, CGPA 8.3',
    detail: 'Software engineering and applied AI, with coursework and projects around LLMs, RAG pipelines and agent systems.',
    tag: 'Education',
  },
  {
    when: '2020 to 2023',
    where: 'Christ College',
    role: 'BCA, CGPA 7.6',
    detail: 'Programming, data structures and databases.',
    tag: 'Education',
  },
];

export default function Timeline() {
  return (
    <>
      <div className="reveal">
        <h2 className="sec-title" id="experienceH">Experience and education</h2>
        <p className="sec-sub">A compact timeline, most recent first. Certifications live in the Resume section below.</p>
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
