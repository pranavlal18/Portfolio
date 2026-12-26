import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import CutFolderHero from './components/CutFolderHero'
import HeroCollage from './components/HeroCollage'
import SelectedWorkBand from './components/SelectedWorkBand'
import FallingLab from './components/FallingLab'
import CaseStudyBlueprint from './components/CaseStudyBlueprint'
import AwardsWall from './components/AwardsWall'
import JourneyTimeline from './components/JourneyTimeline'
import StackAndAbout from './components/StackAndAbout'
import PhoneContact from './components/PhoneContact'
import CobaltFooter from './components/CobaltFooter'
import CaseStudyModal from './components/CaseStudyModal'

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('plkb-theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('plkb-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] relative">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <CutFolderHero onSelectProject={setActiveProject} />
          <HeroCollage />
          <SelectedWorkBand onSelectProject={setActiveProject} />
          <FallingLab onSelectProject={setActiveProject} />
          <CaseStudyBlueprint onSelectProject={setActiveProject} />
          <AwardsWall />
          <JourneyTimeline />
          <StackAndAbout />
          <PhoneContact />
        </main>
        <CobaltFooter />
        <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </MotionConfig>
  )
}

export default App
