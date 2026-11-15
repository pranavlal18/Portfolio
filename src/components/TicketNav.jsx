import { useEffect, useState } from 'react';

// Scrollspy targets (reference lines 273–275): one observer per section, all
// sharing the -40%/-55% rootMargin band so the active link flips as a section
// crosses the middle of the viewport.
const SPY_IDS = ['work', 'featured', 'about', 'contact'];

/**
 * TicketNav — sticky paper ticket bar. Every link points at an absolute
 * `/#anchor` so it lands on the right section from any route (case pages
 * included). Scrollspy sets aria-current on the anchor whose section is in view.
 */
export default function TicketNav() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observers = SPY_IDS.map((id) => {
      const section = document.getElementById(id);
      if (!section) return null;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setCurrent(id);
          });
        },
        { rootMargin: '-40% 0px -55% 0px' },
      );
      io.observe(section);
      return io;
    });

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.round((doc.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observers.forEach((io) => io?.disconnect());
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <div className="topbar">
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="scroll-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="bar">
        <a className="brand" href="/" aria-label="Pranav Lal home" onClick={closeMenu}>
          <span className="brand-star" aria-hidden="true">★</span>
          <span>Pranav Lal · Portfolio</span>
        </a>
        <nav className={open ? 'nav open' : 'nav'} id="nav" aria-label="Primary">
          <a href="/#work" aria-current={current === 'work' ? 'true' : undefined} onClick={closeMenu}>Index</a>
          <a href="/#featured" aria-current={current === 'featured' ? 'true' : undefined} onClick={closeMenu}>Work</a>
          <a href="/#about" aria-current={current === 'about' ? 'true' : undefined} onClick={closeMenu}>About</a>
          <a href="/#contact" aria-current={current === 'contact' ? 'true' : undefined} onClick={closeMenu}>Contact</a>
        </nav>
        <a className="btn btn-tang" href="/#contact" style={{ marginLeft: '10px' }}>
          Hire me
        </a>
        <button
          className="mbtn"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>
      </div>
    </div>
  );
}
