import { useState } from 'react'
import { ArrowUpRight, Check, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { PROFILE } from '../data/portfolio'

export default function CobaltFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer
      id="contact"
      className="relative cobalt-grain text-[#FAF8F2] overflow-hidden border-t-2 border-[#0E0E10]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-5xl sm:text-6xl xl:text-[4.6rem] leading-[0.92]">
              HAVE A GOOD
              <br />
              PROBLEM?
              <br />
              <span className="text-[#E3F545] inline-flex items-center gap-3">
                LET&apos;S BUILD.
                <ArrowUpRight size={42} strokeWidth={2.8} className="inline shrink-0" />
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:border-l-2 lg:border-white/40 lg:pl-7">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full py-4 flex items-center justify-between gap-3 font-mono-ui text-sm sm:text-base border-b border-white/30 hover:text-[#E3F545] transition-colors cursor-pointer focus-ring"
            >
              <span className="inline-flex items-center gap-3 truncate">
                {copied ? <Check size={18} className="text-[#E3F545]" /> : <Mail size={18} />}
                <span>{copied ? 'Email copied!' : PROFILE.email}</span>
              </span>
              <ArrowUpRight size={18} className="shrink-0" />
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="w-full py-4 flex items-center justify-between gap-3 font-mono-ui text-sm sm:text-base border-b border-white/30 hover:text-[#E3F545] transition-colors focus-ring"
            >
              <span className="inline-flex items-center gap-3 truncate">
                <FaGithub size={18} />
                <span>{PROFILE.githubLabel}</span>
              </span>
              <ArrowUpRight size={18} className="shrink-0" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-full py-4 flex items-center justify-between gap-3 font-mono-ui text-sm sm:text-base hover:text-[#E3F545] transition-colors focus-ring"
            >
              <span className="inline-flex items-center gap-3 truncate">
                <FaLinkedin size={18} />
                <span>{PROFILE.linkedinLabel}</span>
              </span>
              <ArrowUpRight size={18} className="shrink-0" />
            </a>
          </div>

          {/* Halftone wireframe globe + sunset ring accent */}
          <div className="lg:col-span-2 hidden lg:flex justify-end">
            <svg viewBox="0 0 150 150" className="w-36 h-36 opacity-90" aria-hidden="true">
              <circle cx="75" cy="75" r="56" fill="none" stroke="#FF5719" strokeWidth="1.8" />
              <ellipse cx="75" cy="75" rx="28" ry="56" fill="none" stroke="#FF5719" strokeWidth="1.4" />
              <ellipse cx="75" cy="75" rx="56" ry="20" fill="none" stroke="#FAF8F2" strokeOpacity="0.6" strokeWidth="1.2" />
              <ellipse cx="75" cy="75" rx="56" ry="38" fill="none" stroke="#FAF8F2" strokeOpacity="0.35" strokeWidth="1" />
              <line x1="19" y1="75" x2="131" y2="75" stroke="#FAF8F2" strokeOpacity="0.5" strokeWidth="1.2" />
              <line x1="75" y1="19" x2="75" y2="131" stroke="#FF5719" strokeOpacity="0.7" strokeWidth="1.2" />
            </svg>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-white/25 flex flex-wrap items-center justify-between gap-3 font-mono-ui text-xs text-white/80">
          <span>© 2026 {PROFILE.name} · Thrissur, Kerala</span>
        </div>
      </div>

      {/* Bottom etched dark sea wave crest */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block w-full h-9 opacity-85 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M0,32 C160,12 310,42 490,26 C660,10 820,40 1010,20 C1190,4 1330,30 1440,14 L1440,48 L0,48 Z"
          fill="#0E0E10"
        />
      </svg>
    </footer>
  )
}
