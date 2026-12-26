import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, CheckSquare } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { SELECTED_WORK } from '../data/portfolio'
import vintageBoatArt from '../assets/art/vintage-boat.jpg'

export default function CaseStudyBlueprint({ onSelectProject }) {
  const fisherman = SELECTED_WORK.find((p) => p.id === 'fisherman')
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 45%'],
  })

  // Live ink-draw pathLengths synced to scroll position
  const draw1 = useTransform(scrollYProgress, [0, 0.45], [0, 1])
  const draw2 = useTransform(scrollYProgress, [0.22, 0.7], [0, 1])
  const draw3 = useTransform(scrollYProgress, [0.45, 0.95], [0, 1])
  const noteRotate = useTransform(scrollYProgress, [0, 1], [8, 2])
  const noteY = useTransform(scrollYProgress, [0, 1], [32, 0])

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16 border-b-2 border-[var(--ink)] overflow-x-clip"
    >
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        {/* Copy */}
        <div className="lg:col-span-4">
          <p className="font-mono-ui text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
            / FEATURED CASE STUDY
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[0.92] mb-4">
            FISHERMAN
            <br />
            SAFETY AGENT
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-soft)] mb-6">
            An AI-powered maritime safety assistant for Kerala fishermen combining real-time ocean data, INCOIS PFZ forecasts, IMD alerts, and boat profiles into actionable GO / CAUTION / NO-GO advisories with Malayalam voice output.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(fisherman)}
              className="btn-primary-zine focus-ring"
            >
              VIEW CASE STUDY
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </button>
            <a
              href={fisherman.repo}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-zine focus-ring"
            >
              GITHUB
              <FaGithub size={15} />
            </a>
          </div>
        </div>

        {/* Blueprint Diagram with scroll-drawn ink connectors */}
        <div className="lg:col-span-6 relative">
          <span className="inline-block font-mono-ui text-xs font-bold uppercase px-2.5 py-0.5 ml-3 -mb-[1.5px] relative z-10 bg-[#E3F545] text-[#0E0E10] border-[1.5px] border-[#0E0E10]">
            SYSTEM ARCHITECTURE
          </span>
          <div className="ink-box rounded-sm p-4 sm:p-6 relative overflow-hidden">
            <svg viewBox="0 0 500 205" className="w-full h-auto block" aria-label="Fisherman Safety Agent 9-node LangGraph architecture">
              {/* User / Boat Profile */}
              <rect x="10" y="24" width="110" height="60" rx="7" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
              <text x="65" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">Fisherman</text>
              <text x="65" y="68" textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="var(--muted)">(Boat Profile)</text>

              {/* Scroll-drawn Arrow 1 */}
              <motion.path
                d="M120 54 L172 54"
                fill="none"
                stroke="var(--orange)"
                strokeWidth="2.4"
                style={{ pathLength: draw1 }}
              />
              <polygon points="168,48 179,54 168,60" fill="var(--orange)" />

              {/* LangGraph Node */}
              <rect x="180" y="16" width="142" height="76" rx="9" fill="var(--mb-tint)" stroke="var(--orange)" strokeWidth="2.2" />
              <text x="251" y="49" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">LangGraph</text>
              <text x="251" y="69" textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="var(--ink-soft)">(9-Node Pipeline)</text>

              {/* Scroll-drawn Arrow 2 */}
              <motion.path
                d="M322 54 L368 54"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="2"
                style={{ pathLength: draw2 }}
              />
              <polygon points="364,48 375,54 364,60" fill="var(--ink)" />

              {/* Marine APIs */}
              <rect x="376" y="24" width="114" height="60" rx="7" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
              <text x="433" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">Marine APIs</text>
              <text x="433" y="68" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="var(--muted)">INCOIS · IMD</text>

              {/* Scroll-drawn down arrows */}
              <motion.path
                d="M251 92 L176 124"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.8"
                style={{ pathLength: draw2 }}
              />
              <motion.path
                d="M251 92 L326 124"
                fill="none"
                stroke="var(--orange)"
                strokeWidth="2"
                style={{ pathLength: draw3 }}
              />

              {/* PFZ & Fuel */}
              <rect x="86" y="124" width="154" height="62" rx="7" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
              <text x="163" y="151" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">PFZ Rank + Fuel</text>
              <text x="163" y="169" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="var(--muted)">RUS Score · Leaflet</text>

              {/* Scroll-drawn bottom connector */}
              <motion.path
                d="M240 155 L264 155"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.8"
                style={{ pathLength: draw3 }}
              />
              <polygon points="260,150 269,155 260,160" fill="var(--ink)" />

              {/* Safety Advice */}
              <rect x="270" y="124" width="166" height="62" rx="7" fill="var(--be-tint)" stroke="var(--ink)" strokeWidth="1.8" />
              <text x="353" y="151" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">GO / CAUTION / NO-GO</text>
              <text x="353" y="169" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="var(--ink-soft)">Malayalam Edge-TTS</text>
            </svg>

            {/* Small woodcut fishing boat anchored bottom-left */}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-dashed border-[var(--rule)] pt-3">
              <div className="w-28 sm:w-36 overflow-hidden rounded border border-[var(--rule)] bg-[#F3F0E8] p-1">
                <img
                  src={vintageBoatArt}
                  alt="Woodcut Kerala fishing boat sketch"
                  className="w-full h-11 object-cover grayscale contrast-125"
                />
              </div>
              <span className="font-mono-ui text-xs text-[var(--muted)] text-right">
                Groq → Gemini failover
                <br />
                Rule-based offline safety fallback
              </span>
            </div>
          </div>
        </div>

        {/* Torn cobalt swatch + Acid-lime handwritten sticky checklist */}
        <div className="lg:col-span-2 flex flex-col items-center relative">
          <div
            className="hidden lg:block absolute -left-10 top-1/2 -translate-y-1/2 w-12 h-48 bg-[var(--cobalt)] opacity-95 -rotate-3 pointer-events-none"
            style={{ clipPath: 'polygon(14% 0%, 88% 4%, 100% 35%, 85% 68%, 95% 100%, 10% 94%, 0% 52%)' }}
            aria-hidden="true"
          />
          <motion.div
            style={{ rotate: noteRotate, y: noteY }}
            className="sticky-checklist p-4 w-full max-w-[210px] space-y-2.5 relative z-10 will-change-transform"
          >
            <span className="tape-strip -top-2.5 left-1/2 -translate-x-1/2 -rotate-3 w-12 h-3 bg-[#FAF8F2]" />
            {['Weather forecast', 'Marine alerts', 'Trip risk analysis', 'Malayalam TTS'].map((item) => (
              <div key={item} className="flex items-center gap-2 font-hand text-xl font-bold leading-tight">
                <CheckSquare size={16} strokeWidth={2.4} className="shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
