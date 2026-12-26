import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'contact-form', label: 'CONTACT', href: '#contact-form' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const onScroll = () => {
      const y = window.scrollY + 180
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= y) {
          setActive(sections[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0E0E10] text-[#F3F0E8] border-b border-black/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="font-display text-2xl tracking-tight text-[#F3F0E8] flex items-center focus-ring"
        >
          {PROFILE.monogram}
          <span className="text-[#FF5719]">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-mono-ui text-xs tracking-wider uppercase px-2 py-1 transition-colors focus-ring ${
                  isActive
                    ? 'bg-[#E3F545] text-[#0E0E10] font-bold rounded-[2px]'
                    : 'text-[#D6D2C8] hover:text-[#E3F545]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="w-14 h-7 rounded-full border border-neutral-500 bg-[#1B1B20] p-0.5 flex items-center cursor-pointer focus-ring transition-colors"
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center bg-[#F3F0E8] text-[#0E0E10] transition-transform duration-200 ${
                theme === 'dark' ? 'translate-x-7' : 'translate-x-0'
              }`}
            >
              {theme === 'light' ? <Sun size={12} strokeWidth={2.4} /> : <Moon size={12} strokeWidth={2.4} />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden w-9 h-9 rounded border border-neutral-600 flex items-center justify-center text-[#F3F0E8] focus-ring"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0E0E10] border-t border-neutral-800 px-5 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block font-mono-ui text-sm uppercase tracking-wider px-3 py-2.5 rounded ${
                active === link.id
                  ? 'bg-[#E3F545] text-[#0E0E10] font-bold'
                  : 'text-[#F3F0E8] hover:bg-neutral-800'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
      {/* Scroll-driven acid-lime progress ruler */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[3px] w-full bg-[#E3F545] pointer-events-none"
      />
    </header>
  )
}
