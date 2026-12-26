import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, BarChart3, Cpu, Layers, Smartphone } from 'lucide-react'
import { ARCHIVE_REPOS, PROFILE, TECH_STACK } from '../data/portfolio'
import sketchNotebookArt from '../assets/art/sketch-notebook.jpg'

const ICONS = {
  cpu: Cpu,
  layers: Layers,
  smartphone: Smartphone,
  chart: BarChart3,
}

export default function StackAndAbout() {
  const [showArchive, setShowArchive] = useState(false)
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 40%'],
  })
  const notebookRotate = useTransform(scrollYProgress, [0, 1], [-7, 2])
  const notebookY = useTransform(scrollYProgress, [0, 1], [28, -18])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16 overflow-x-clip"
    >
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Capabilities 2x2 Pastel Bento */}
        <div className="lg:col-span-7">
          <div className="grid sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-4">
              <p className="font-mono-ui text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
                / CAPABILITIES
              </p>
              <h2 className="font-display text-4xl leading-[0.92] mb-3">
                TECH
                <br />
                STACK
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-soft)] mb-3">
                Tools and technologies I use to build, ship and experiment.
              </p>
              <ArrowUpRight size={18} className="text-[var(--orange)]" />
            </div>

            <div className="sm:col-span-8 grid sm:grid-cols-2 gap-3.5">
              {TECH_STACK.map((group) => {
                const Icon = ICONS[group.icon]
                return (
                  <div
                    key={group.id}
                    style={{ background: group.bg }}
                    className="p-4 rounded-lg border-[1.5px] border-[var(--ink)] shadow-[3px_3px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={17} strokeWidth={2.3} />
                      <h3 className="font-bold text-sm sm:text-base">{group.title}</h3>
                    </div>
                    <p className="font-mono-ui text-xs leading-relaxed text-[var(--ink-soft)]">
                      {group.items}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Compact expandable repo archive ledger */}
          <div className="mt-8 pt-6 border-t border-[var(--rule)]">
            <button
              type="button"
              onClick={() => setShowArchive((v) => !v)}
              className="btn-outline-zine text-xs focus-ring"
            >
              {showArchive ? 'Hide Repo Archive −' : 'More GitHub Repos +'}
            </button>

            {showArchive && (
              <div className="mt-4 ink-box rounded-md divide-y divide-[var(--rule)] overflow-hidden">
                {ARCHIVE_REPOS.map((repo) => (
                  <a
                    key={repo.name}
                    href={`https://github.com/pranavlal18/${repo.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 px-4 py-2.5 text-sm hover:bg-[var(--paper-2)] transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="font-mono-ui text-xs font-bold mr-2">{repo.name}</span>
                      <span className="text-xs text-[var(--muted)]">{repo.desc}</span>
                    </div>
                    <span className="font-mono-ui text-xs text-[var(--orange)] shrink-0">
                      {repo.lang} ↗
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: About + Overhead Spiral Notebook Sketch */}
        <div className="lg:col-span-5 grid sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-6">
            <p className="font-mono-ui text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
              / ABOUT
            </p>
            <h2 className="font-display text-4xl leading-[0.92] mb-4">
              A BUILDER
              <br />
              AT <span className="text-[var(--orange)]">HEART.</span>
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-[var(--ink-soft)]">
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="sm:col-span-6 flex justify-center">
            <motion.div
              style={{ rotate: notebookRotate, y: notebookY }}
              className="w-full max-w-[260px] art-multiply-framed will-change-transform"
            >
              <img
                src={sketchNotebookArt}
                alt="Overhead illustration of an open spiral notebook with flowchart and boat pencil sketches"
                className="w-full h-auto rounded-md art-multiply select-none"
                draggable="false"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
