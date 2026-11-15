/**
 * NotFound — paper-collage 404. Same identity, one big ink number and two ways home.
 */
export default function NotFound({ onHome }) {
  return (
    <main id="top" className="wrap nf">
      <p className="kicker"><i aria-hidden="true"></i> 404 · off the map</p>
      <h1 className="nf-title" aria-label="Page not found">
        <span>404</span>
        <span className="out">OFF THE</span>
        <span className="tang">MAP.</span>
      </h1>
      <p className="lede">That page isn’t a stop on this route. The work is, though.</p>
      <div className="hero-cta">
        <a className="btn btn-ink" href="/#featured" onClick={(e) => { e.preventDefault(); onHome?.(); }}>See the work ↓</a>
        <a className="btn btn-paper" href="/" onClick={(e) => { e.preventDefault(); onHome?.(); }}>Home ↑</a>
      </div>
    </main>
  );
}
