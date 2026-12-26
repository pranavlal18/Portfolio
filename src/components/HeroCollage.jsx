import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, GraduationCap, Mail, MapPin, Plus } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import heroGlobeArt from '../assets/art/hero-globe.jpg'
import vintageBoatArt from '../assets/art/vintage-boat.jpg'

export default function HeroCollage() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Multi-depth GPU-only scroll parallax
  const copyY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const globeY = useTransform(scrollYProgress, [0, 1], [36, -36])
  const globeRotate = useTransform(scrollYProgress, [0, 1], [-5, 5])
  const termY = useTransform(scrollYProgress, [0, 1], [54, -52])
  const meshY = useTransform(scrollYProgress, [0, 1], [-30, 38])
  const meshX = useTransform(scrollYProgress, [0, 1], [14, -12])
  const boatY = useTransform(scrollYProgress, [0, 1], [32, -26])
  const boatRotate = useTransform(scrollYProgress, [0, 1], [-5, 1])

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative overflow-x-clip border-b-2 border-[var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center relative">
          {/* Left Typographic Column */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-6 relative z-10 will-change-transform"
          >
            <h1 className="font-display text-[3.35rem] sm:text-[4.65rem] xl:text-[5.5rem] leading-[0.9] mb-5 tracking-tight">
              <span className="block">I BUILD</span>
              <span className="block">THINGS</span>
              <span className="block">
                THAT{' '}
                <span
                  className="inline-block italic pr-2 text-[var(--orange)]"
                  style={{ transform: 'rotate(-2deg)' }}
                >
                  THINK.
                </span>
              </span>
            </h1>

            <div className="inline-block font-mono-ui text-xs sm:text-sm px-3 py-1.5 mb-4 font-semibold bg-[var(--ink)] text-[var(--paper)] rounded-[2px]">
              {PROFILE.subtitle}
            </div>

            <p className="text-base sm:text-lg max-w-lg leading-relaxed mb-5 text-[var(--ink-soft)]">
              {PROFILE.tagline}
            </p>

            {/* Metadata row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 font-mono-ui text-xs font-semibold mb-7">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap size={15} className="text-[var(--orange)]" />
                {PROFILE.educationBadge}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[var(--orange)]" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3F545] text-[#0E0E10] border-[1.5px] border-[#0E0E10] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#0E0E10] animate-pulse" />
                {PROFILE.status}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3.5">
              <a href="#work" className="btn-primary-zine focus-ring">
                VIEW MY WORK
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
              <a href="#contact-form" className="btn-outline-zine focus-ring">
                GET IN TOUCH
                <Mail size={14} strokeWidth={2.2} />
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Collage Column */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[340px] sm:min-h-[430px] lg:min-h-[470px]">
            {/* Registration crosshair */}
            <div
              className="hidden sm:block absolute left-4 top-1/3 w-7 h-7 pointer-events-none opacity-45"
              aria-hidden="true"
            >
              <span className="absolute left-1/2 top-0 h-full w-px bg-[var(--ink)]" />
              <span className="absolute top-1/2 left-0 w-full h-px bg-[var(--ink)]" />
              <span className="absolute inset-1.5 rounded-full border border-[var(--ink)]" />
            </div>

            {/* Main generated halftone globe collage */}
            <motion.div
              style={{ y: globeY, rotate: globeRotate }}
              className="relative w-[92%] max-w-[460px] art-multiply-framed will-change-transform"
            >
              <img
                src={heroGlobeArt}
                alt="Halftone cobalt Earth globe collage with orange dot burst and lime orbit"
                className="w-full h-auto rounded-lg mix-blend-multiply dark:mix-blend-normal brightness-[1.04] contrast-[1.04] select-none"
                draggable="false"
              />
            </motion.div>

            {/* Floating terminal window */}
            <motion.div
              style={{ y: termY }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="absolute top-6 left-2 sm:left-8 z-20 -rotate-3 rounded-md overflow-hidden border-[1.5px] border-[#0E0E10] shadow-[4px_5px_0_rgba(14,14,16,0.45)] bg-[#141418] text-[#F3F0E8] w-[158px] sm:w-[178px] will-change-transform"
            >
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#232329] border-b border-neutral-700">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5719]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E3F545]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80]" />
              </div>
              <pre className="m-0 px-3 py-2.5 font-mono-ui text-xs leading-relaxed text-[#E3F545]">
{`> build()
> train()
> deploy()
> iterate()`}
              </pre>
            </motion.div>

            {/* Floating terrain wireframe window */}
            <motion.div
              style={{ y: meshY, x: meshX }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="absolute bottom-10 right-2 sm:right-6 z-20 rotate-2 rounded-md overflow-hidden border-[1.5px] border-[#0E0E10] shadow-[4px_5px_0_rgba(14,14,16,0.45)] bg-[#121318] w-[170px] sm:w-[205px] will-change-transform"
            >
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#232329] border-b border-neutral-700">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5719]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E3F545]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80]" />
              </div>
              <svg viewBox="0 0 200 84" className="w-full block" aria-hidden="true">
                <path d="M0,62 Q28,22 58,48 T120,24 T200,50" fill="none" stroke="#F3F0E8" strokeOpacity="0.65" strokeWidth="1" />
                <path d="M0,70 Q34,30 68,54 T132,34 T200,58" fill="none" stroke="#E3F545" strokeOpacity="0.85" strokeWidth="1.2" />
                <path d="M0,52 Q30,10 62,38 T124,14 T200,40" fill="none" stroke="#537BFF" strokeOpacity="0.9" strokeWidth="1.2" />
                <path d="M0,78 Q40,42 78,64 T146,44 T200,66" fill="none" stroke="#F3F0E8" strokeOpacity="0.4" strokeWidth="1" />
                <path d="M0,44 Q24,18 52,32 T116,20 T200,32" fill="none" stroke="#FF5719" strokeOpacity="0.65" strokeWidth="1" />
              </svg>
            </motion.div>

            {/* Taped monochrome fishing boat clipping */}
            <motion.div
              style={{ y: boatY, rotate: boatRotate }}
              whileHover={{ rotate: 0, scale: 1.04 }}
              className="absolute bottom-7 left-4 sm:left-16 z-20 p-1.5 bg-[#FAF8F2] border-[1.5px] border-[#0E0E10] shadow-[3px_4px_0_rgba(14,14,16,0.38)] w-[132px] sm:w-[154px] will-change-transform"
            >
              <span className="tape-strip -top-2.5 left-1/2 -translate-x-1/2 rotate-3 w-10 h-3" />
              <img
                src={vintageBoatArt}
                alt="Vintage ink woodcut illustration of a Kerala fishing boat"
                className="w-full h-14 sm:h-16 object-cover grayscale contrast-125"
              />
            </motion.div>

            {/* Far-right vertical capability tags */}
            <div className="hidden xl:flex flex-col items-end gap-1.5 font-mono-ui text-xs tracking-widest uppercase absolute -right-4 top-6 z-30 text-[var(--ink-soft)]">
              {PROFILE.sideTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
              <Plus size={16} className="mt-2 text-[var(--ink)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
