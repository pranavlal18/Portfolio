import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { AWARDS } from '../data/portfolio'

function AwardEmblem({ kind }) {
  if (kind === 'trophy') {
    return (
      <div className="w-11 h-11 rounded-full bg-[#FF5719]/20 border-[1.5px] border-[#0E0E10] flex items-center justify-center mx-auto mb-2">
        <Trophy size={22} className="text-[#FF5719]" strokeWidth={2.3} />
      </div>
    )
  }
  if (kind === 'asap') {
    return (
      <div className="font-display text-3xl tracking-tight text-[#163FE0] mb-1.5">
        ASAP
      </div>
    )
  }
  return (
    <div className="font-sans font-black text-3xl tracking-tighter text-[#0E0E10] mb-1.5">
      aws
    </div>
  )
}

function HangingBadge({ award, index, sway }) {
  const rotate = useTransform(sway, (s) => award.tilt + s * (index % 2 === 0 ? 1 : -0.85))
  return (
    <motion.div
      whileHover={{ rotate: 0, y: -4, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      style={{
        background: award.cardBg,
        rotate,
        transformOrigin: 'top center',
      }}
      className="relative rounded-xl border-[1.5px] border-[#0E0E10] shadow-[3px_4px_0_rgba(14,14,16,0.28)] px-5 py-6 text-center text-[#0E0E10] will-change-transform"
    >
      {/* Lanyard hole */}
      <span
        className="w-3 h-3 rounded-full bg-[var(--paper)] border-[1.5px] border-[#0E0E10] block mx-auto -mt-3 mb-3"
        aria-hidden="true"
      />
      <AwardEmblem kind={award.kind} />
      <h3 className="font-bold text-base leading-snug whitespace-pre-line mb-3">
        {award.title}
      </h3>
      <span
        style={{ background: award.pillBg, color: award.pillInk }}
        className="inline-block font-mono-ui text-xs font-bold px-3 py-1 rounded border border-[#0E0E10]"
      >
        {award.badge}
      </span>
    </motion.div>
  )
}

export default function AwardsWall() {
  const sectionRef = useRef(null)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const rawSway = useTransform(scrollVelocity, [-1800, 0, 1800], [-6, 0, 6])
  const sway = useSpring(rawSway, { stiffness: 120, damping: 12, mass: 0.7 })

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto px-5 sm:px-8 py-14 border-b-2 border-[var(--ink)]"
    >
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-3">
          <p className="font-mono-ui text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
            / RECOGNITION
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[0.92]">
            AWARDS &amp;
            <br />
            CREDENTIALS
          </h2>
        </div>

        <div className="lg:col-span-9 relative">
          {/* Hanging curved string line aligned with the 3 card centers */}
          <svg
            viewBox="0 0 900 44"
            className="hidden sm:block w-full h-11 -mb-5 pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M30,12 Q145,28 150,24 Q300,38 450,12 Q600,38 750,24 Q760,28 870,12"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
            />
            <circle cx="150" cy="24" r="4.5" fill="var(--ink)" />
            <circle cx="450" cy="12" r="4.5" fill="var(--ink)" />
            <circle cx="750" cy="24" r="4.5" fill="var(--ink)" />
          </svg>

          <div className="grid sm:grid-cols-3 gap-5">
            {AWARDS.map((award, index) => (
              <HangingBadge key={award.id} award={award} index={index} sway={sway} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
