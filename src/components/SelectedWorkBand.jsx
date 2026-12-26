import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SELECTED_WORK } from '../data/portfolio'

export default function SelectedWorkBand({ onSelectProject }) {
  const [offset, setOffset] = useState(0)
  const bandRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  })

  const topWaveX = useTransform(scrollYProgress, [0, 1], [-32, 32])
  const bottomWaveX = useTransform(scrollYProgress, [0, 1], [32, -32])
  const headingY = useTransform(scrollYProgress, [0, 1], [18, -18])

  const ordered = [
    ...SELECTED_WORK.slice(offset),
    ...SELECTED_WORK.slice(0, offset),
  ]

  const prev = () => setOffset((v) => (v - 1 + SELECTED_WORK.length) % SELECTED_WORK.length)
  const next = () => setOffset((v) => (v + 1) % SELECTED_WORK.length)

  return (
    <div id="work" ref={bandRef} className="relative overflow-x-clip">
      {/* Top wavy cobalt transition */}
      <motion.svg
        style={{ x: topWaveX }}
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className="block w-[112%] -ml-[6%] h-7 sm:h-10 -mb-px will-change-transform"
        aria-hidden="true"
      >
        <path
          d="M0,22 C180,40 360,4 540,20 C720,36 900,2 1080,22 C1260,40 1350,10 1440,18 L1440,42 L0,42 Z"
          fill="var(--cobalt)"
        />
      </motion.svg>

      <section className="cobalt-grain text-[#FAF8F2] py-12 sm:py-16 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Heading column */}
            <motion.div style={{ y: headingY }} className="lg:col-span-2 will-change-transform">
              <p className="font-mono-ui text-xs uppercase tracking-widest text-[#E3F545] mb-2">
                / FEATURED PROJECTS
              </p>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.9]">
                SELECTED
                <br />
                WORK
              </h2>
              <svg viewBox="0 0 120 26" className="w-28 mt-4" aria-hidden="true">
                <path
                  d="M4,18 Q22,4 38,16 T72,13 T112,8"
                  fill="none"
                  stroke="#E3F545"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Curved card strip */}
            <div className="lg:col-span-10">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous project"
                  className="hidden sm:flex shrink-0 w-9 h-9 rounded-full items-center justify-center bg-[#0E0E10]/60 hover:bg-[#0E0E10] text-[#FAF8F2] border border-white/35 cursor-pointer transition-colors focus-ring"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex-1 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-3.5 py-2">
                  {ordered.map((project, idx) => (
                    <motion.button
                      key={project.id}
                      layout
                      type="button"
                      onClick={() => onSelectProject(project)}
                      whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      style={{ rotate: `${project.tilt}deg` }}
                      className="group relative rounded-xl overflow-hidden text-left border-[1.5px] border-[#0E0E10] shadow-[4px_6px_0_rgba(10,16,52,0.55)] cursor-pointer focus-ring aspect-[3/4] sm:aspect-[3/4.1] bg-[#0E0E10]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(14,14,16,0.06) 0%, rgba(14,14,16,0.18) 38%, rgba(14,14,16,0.78) 65%, rgba(14,14,16,0.96) 100%)',
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col gap-2">
                        <span className="font-mono-ui text-xs text-[#E3F545] opacity-90">
                          0{((offset + idx) % SELECTED_WORK.length) + 1}
                        </span>
                        <h3 className="font-bold text-sm leading-tight text-[#FAF8F2]">
                          {project.shortTitle}
                        </h3>
                        <div className="flex flex-wrap gap-1">
                          {project.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="font-mono-ui text-xs px-1.5 py-0.5 rounded-full bg-[#0E0E10]/80 text-[#FAF8F2] border border-white/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project"
                  className="hidden sm:flex shrink-0 w-9 h-9 rounded-full items-center justify-center bg-[#0E0E10]/60 hover:bg-[#0E0E10] text-[#FAF8F2] border border-white/35 cursor-pointer transition-colors focus-ring"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Dots */}
              <div className="flex items-center justify-center gap-2 mt-5">
                {SELECTED_WORK.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setOffset(idx)}
                    aria-label={`Show ${p.title} first`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer focus-ring ${
                      offset === idx ? 'w-6 bg-[#E3F545]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom wavy cobalt transition */}
      <motion.svg
        style={{ x: bottomWaveX }}
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className="block w-[112%] -ml-[6%] h-7 sm:h-10 -mt-px will-change-transform"
        aria-hidden="true"
      >
        <path
          d="M0,18 C220,2 440,38 680,18 C920,0 1160,36 1440,14 L1440,0 L0,0 Z"
          fill="var(--cobalt)"
        />
      </motion.svg>
    </div>
  )
}
