import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { JOURNEY } from '../data/portfolio'
import keralaPalmsArt from '../assets/art/kerala-palms.jpg'

export default function JourneyTimeline() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 55%'],
  })

  const spineScaleY = useTransform(scrollYProgress, [0, 0.85], [0, 1])
  const palmsY = useTransform(scrollYProgress, [0, 1], [34, -22])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16 border-b-2 border-[var(--ink)] overflow-x-clip"
    >
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-3">
          <p className="font-mono-ui text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
            / THE JOURNEY
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[0.92]">
            EXPERIENCE
            <br />
            &amp; EDUCATION
          </h2>
        </div>

        <div className="lg:col-span-5">
          <div className="relative pl-7 space-y-6">
            {/* Background dashed guide line */}
            <span
              className="w-[2px] bg-[var(--rule)] absolute left-[6px] top-2.5 bottom-6"
              aria-hidden="true"
            />
            {/* Scroll-drawn orange timeline spine */}
            <motion.span
              style={{ scaleY: spineScaleY, transformOrigin: '50% 0%' }}
              className="w-[2.5px] bg-[var(--orange)] absolute left-[6px] top-2.5 bottom-6 will-change-transform"
              aria-hidden="true"
            />
            {JOURNEY.map((entry) => (
              <div key={`${entry.period}-${entry.title}`} className="relative">
                <motion.span
                  initial={{ scale: 0.6 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="w-3.5 h-3.5 rounded-full bg-[var(--orange)] border-[1.5px] border-[var(--ink)] absolute -left-7 top-1 z-10"
                  aria-hidden="true"
                />
                <p className="font-mono-ui text-xs font-bold text-[var(--orange)] mb-0.5">
                  {entry.period}
                </p>
                <h3 className="font-bold text-base leading-snug">
                  {entry.title}{' '}
                  <span className="font-normal text-[var(--muted)]">· {entry.org}</span>
                </h3>
                <p className="text-sm text-[var(--ink-soft)] mt-0.5 leading-relaxed">
                  {entry.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Kerala Palms & Orange Sun Woodcut Art with gentle scroll parallax */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <motion.div
            style={{ y: palmsY }}
            className="w-full max-w-[340px] art-multiply-framed will-change-transform"
          >
            <img
              src={keralaPalmsArt}
              alt="Kerala coastal coconut palm trees and setting vermilion-orange sun woodcut illustration"
              className="w-full h-auto rounded-md art-multiply select-none"
              draggable="false"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
