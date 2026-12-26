import { useRef } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Cpu, Layers, Smartphone } from 'lucide-react'
import { TECH_STACK } from '../data/portfolio'

/*
 * Adapted from copy-any-ui's `bento-tools` block:
 * Dark matte atelier grid where one continuous spotlight walks across the tiles
 * following the visitor's pointer, lighting up each category's emblem & border.
 */
const ACCENTS = {
  ai: { color: '#E3F545', span: 'md:col-span-7', tag: 'CORE' },
  backend: { color: '#FF5719', span: 'md:col-span-5', tag: 'APIS' },
  web: { color: '#6E95FF', span: 'md:col-span-5', tag: 'SHIP' },
  ml: { color: '#FAF8F2', span: 'md:col-span-7', tag: 'DATA' },
}

const ICONS = {
  cpu: Cpu,
  layers: Layers,
  smartphone: Smartphone,
  chart: BarChart3,
}

export default function TechStackSection() {
  const gridRef = useRef(null)

  const handlePointerMove = (e) => {
    const el = gridRef.current
    if (!el || e.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--lamp-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--lamp-y', `${e.clientY - rect.top}px`)
    el.style.setProperty('--lamp-op', '1')
  }

  const handlePointerLeave = () => {
    const el = gridRef.current
    if (!el) return
    el.style.setProperty('--lamp-op', '0')
  }

  return (
    <section
      id="stack"
      className="relative bg-[#0E0E10] text-[#F3F0E8] border-b-2 border-[#0E0E10] overflow-x-clip py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.9]">
              TECH <span className="text-[#FF5719]">STACK</span>
            </h2>
          </div>
        </div>

        {/* Continuous cursor-lit matte tool grid */}
        <div
          ref={gridRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            '--lamp-x': '50%',
            '--lamp-y': '40%',
            '--lamp-op': '0',
          }}
          className="relative grid md:grid-cols-12 gap-3.5 group"
        >
          {/* Shared spotlight glow walking across tiles */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -inset-4 z-10 transition-opacity duration-300"
            style={{
              opacity: 'var(--lamp-op)',
              background:
                'radial-gradient(360px circle at var(--lamp-x) var(--lamp-y), rgba(227,245,69,0.14), rgba(255,87,25,0.06) 45%, transparent 72%)',
            }}
          />

          {TECH_STACK.map((group, idx) => {
            const Icon = ICONS[group.icon]
            const meta = ACCENTS[group.id] || ACCENTS.ai
            const tokens = group.items.split(' · ')

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0.9, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`${meta.span} relative rounded-2xl bg-[#18181C] border border-white/12 p-6 sm:p-7 overflow-hidden flex flex-col justify-between min-h-[210px] hover:border-white/30 transition-colors`}
              >
                {/* Faint blueprint crosshair & embossed corner emblem */}
                <Icon
                  size={136}
                  strokeWidth={1}
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -bottom-6 text-white/[0.045] transition-transform duration-300"
                />

                <div className="relative z-10 mb-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span
                        style={{ color: meta.color, borderColor: meta.color }}
                        className="w-10 h-10 rounded-lg border bg-[#0E0E10] flex items-center justify-center shrink-0"
                      >
                        <Icon size={18} strokeWidth={2.2} />
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl xl:text-[1.7rem] tracking-tight leading-[1.02] text-[#FAF8F2] min-w-0 break-words">
                        {group.title}
                      </h3>
                    </div>
                    <span
                      style={{ color: meta.color }}
                      className="font-mono-ui text-xs font-bold tracking-widest uppercase shrink-0 pt-1"
                    >
                      {meta.tag}
                    </span>
                  </div>
                  {group.summary && (
                    <p className="text-sm text-neutral-400 leading-relaxed max-w-xl">
                      {group.summary}
                    </p>
                  )}
                </div>

                <div className="relative z-10 flex flex-wrap gap-2">
                  {tokens.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-ui text-xs px-3 py-1.5 rounded-full bg-[#0E0E10]/90 text-[#E8E4DA] border border-white/15 hover:border-[#E3F545] hover:text-[#E3F545] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
