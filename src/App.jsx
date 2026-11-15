import { useEffect, useState } from 'react';
import TicketNav from './components/TicketNav';
import StickerHero from './components/StickerHero';
import WorkRail from './components/WorkRail';
import CaseDialog from './components/CaseDialog';
import CaseFile from './components/CaseFile';
import NotFound from './components/NotFound';
import HowIWork from './components/HowIWork';
import Timeline from './components/Timeline';
import Capabilities from './components/Capabilities';
import Workbench from './components/Workbench';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import { CASES, FEATURED, MORE } from './content/cases';
import { CASE_DETAILS } from './content/caseDetails';
import { CASE_STUDIES } from './content/caseStudies';
import { useReveal } from './hooks/useReveal';
import { useRoute } from './hooks/useRoute';

const featuredCases = FEATURED.map((slug) => CASES[slug]);
const moreCases = MORE.map((slug) => CASES[slug]);

/** Slugs in deterministic display order for "Next project →" navigation. */
const CASE_ORDER = ['fisherman', 'coderag', 'fakereview', 'dudhwala', 'salespilot', 'bingetime'];

function HomePage({ onOpen }) {
  const revealRef = useReveal();

  // Honour /#anchor deep-links when landing on the homepage from any route.
  useEffect(() => {
    if (!window.location.hash) return undefined;
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    if (!target) return undefined;
    const raf = window.requestAnimationFrame?.(() => {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }) ?? window.setTimeout(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }), 0);
    return () => {
      if (typeof window.cancelAnimationFrame === 'function' && typeof raf === 'number') {
        window.cancelAnimationFrame(raf);
      } else if (typeof raf === 'number') {
        window.clearTimeout(raf);
      }
    };
  }, []);

  return (
    <div ref={revealRef}>
      <main id="top" className="wrap">
        <StickerHero />
        <WorkRail
          id="rail1"
          name="featured"
          sectionId="featured"
          sectionLabel="Featured work rail"
          title="Six living cards."
          sub="Each one breathes — rendered from React/TypeScript with Raea. Drag the rail, or open any card."
          cases={featuredCases}
          goto={{ target: '#more', label: 'All work →' }}
          onOpen={onOpen}
        />
        <WorkRail
          id="rail2"
          name="more"
          sectionId="more"
          sectionLabel="More work rail"
          title="More projects."
          sub="Six highlights from the last few years. Click to open the quick case view."
          cases={moreCases}
          goto={{ target: '#resume', label: 'Resume ↓' }}
          onOpen={onOpen}
        />
        <section id="about" aria-labelledby="aboutH">
          <HowIWork />
        </section>
        <section id="experience" aria-labelledby="experienceH">
          <Timeline />
        </section>
        <section id="systems" aria-labelledby="systemsH">
          <Capabilities />
        </section>
        <section id="workbench" aria-labelledby="workbenchH">
          <Workbench />
        </section>
        <section id="resume" aria-labelledby="resumeH">
          <ResumeSection />
        </section>
        <section id="contact" className="contact" aria-labelledby="contactH">
          <ContactSection />
        </section>
      </main>
      <footer>
        <div className="wrap foot">
          <span>{'Pranav © 2026'}</span>
          <span style={{ marginLeft: 'auto', display: 'flex', gap: '14px' }}>
            <a href="/#featured">Work</a>
            <a href="/#resume">Resume</a>
            <a href="/#contact">Contact</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

function CasePage({ study, onHome }) {
  const currentIndex = CASE_ORDER.indexOf(study.slug);
  const nextSlug = CASE_ORDER[currentIndex + 1] ?? CASE_ORDER[0];
  const nextStudy = CASE_STUDIES[nextSlug];

  return (
    <div>
      <a className="skip-link" href="#top">Skip to content</a>
    <TicketNav />
      <main>
        <CaseFile study={study} nextStudy={nextStudy} onBack={onHome} />
      </main>
      <footer>
        <div className="wrap foot">
          <span>{'Pranav © 2026'}</span>
          <span style={{ marginLeft: 'auto', display: 'flex', gap: '14px' }}>
            <a href="/">Home</a>
            <a href="/#featured">Work</a>
            <a href="/#resume">Resume</a>
            <a href="/#contact">Contact</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const [pathname, navigate] = useRoute();
  const [openSlug, setOpenSlug] = useState(null);

  // Resolve /work/<slug> — trailing slashes stripped; "/index.html" collapses to "/"
  const clean =
    pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  const workMatch = clean.match(/^\/work\/([a-z0-9-]+)$/);
  const study = workMatch
    ? Object.values(CASE_STUDIES).find((s) => s.route === `/work/${workMatch[1]}`) ?? null
    : null;

  const onHome = () => navigate('/');

  if (study) return <CasePage study={study} onHome={onHome} />;
  if (workMatch || clean !== '/') {
    return (
      <div>
        <a className="skip-link" href="#top">Skip to content</a>
    <TicketNav />
        <NotFound onHome={onHome} />
      </div>
    );
  }

  return (
    <div>
      <a className="skip-link" href="#top">Skip to content</a>
      <TicketNav onHome={onHome} />
      <HomePage onOpen={setOpenSlug} />
      <CaseDialog
        detail={openSlug ? CASE_DETAILS[openSlug] : null}
        onClose={() => setOpenSlug(null)}
      />
    </div>
  );
}

export default App;
