import { useEffect, useRef, useState } from 'react'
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
  const progressRef = useRef(null)

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    let raf = 0

    const update = () => {
      raf = 0
      const scrollY = window.scrollY
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxScroll))})`
      }
      const y = scrollY + 180
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= y) {
          setActive((prev) => (prev === sections[i].id ? prev : sections[i].id))
          break
        }
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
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
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
        className="h-[3px] w-full bg-[#E3F545] pointer-events-none"
      />
    </header>
  )
}
