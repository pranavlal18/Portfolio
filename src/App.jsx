import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import CutFolderHero from './components/CutFolderHero'
import HeroCollage from './components/HeroCollage'
import LazySection from './components/LazySection'

const SelectedWorkBand = lazy(() => import('./components/SelectedWorkBand'))
const FallingLab = lazy(() => import('./components/FallingLab'))
const CaseStudyBlueprint = lazy(() => import('./components/CaseStudyBlueprint'))
const AwardsWall = lazy(() => import('./components/AwardsWall'))
const JourneyTimeline = lazy(() => import('./components/JourneyTimeline'))
const TechStackSection = lazy(() => import('./components/TechStackSection'))
const AboutSection = lazy(() => import('./components/AboutSection'))
const PhoneContact = lazy(() => import('./components/PhoneContact'))
const CobaltFooter = lazy(() => import('./components/CobaltFooter'))
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal'))
const NotFoundPage = lazy(() => import('./components/NotFoundPage'))

const isHomePath = () => {
  const p = window.location.pathname.replace(/\/+$/, '')
  return p === '' || p === '/' || p === '/index.html'
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('plkb-theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const [activeProject, setActiveProject] = useState(null)
  const [isNotFound, setIsNotFound] = useState(() => !isHomePath())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('plkb-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    const onPop = () => setIsNotFound(!isHomePath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const goHome = () => {
    window.history.pushState({}, '', '/')
    setIsNotFound(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  if (isNotFound) {
    return (
      <Suspense fallback={<div aria-hidden="true" className="min-h-screen bg-[var(--paper)]" />}>
        <NotFoundPage onGoHome={goHome} />
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] relative">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <CutFolderHero onSelectProject={setActiveProject} />
        <HeroCollage />
        <LazySection id="work" minHeight="380px">
          <SelectedWorkBand onSelectProject={setActiveProject} />
        </LazySection>
        <LazySection id="lab" minHeight="700px">
          <FallingLab onSelectProject={setActiveProject} />
        </LazySection>
        <LazySection minHeight="620px">
          <CaseStudyBlueprint onSelectProject={setActiveProject} />
        </LazySection>
        <LazySection minHeight="280px">
          <AwardsWall />
        </LazySection>
        <LazySection id="experience" minHeight="640px">
          <JourneyTimeline />
        </LazySection>
        <LazySection id="stack" minHeight="560px">
          <TechStackSection />
        </LazySection>
        <LazySection id="about" minHeight="520px">
          <AboutSection />
        </LazySection>
        <LazySection id="contact-form" minHeight="680px">
          <PhoneContact />
        </LazySection>
      </main>
      <LazySection minHeight="320px">
        <CobaltFooter />
      </LazySection>
      {activeProject && (
        <Suspense fallback={null}>
          <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
        </Suspense>
      )}
    </div>
  )
}

export default App
