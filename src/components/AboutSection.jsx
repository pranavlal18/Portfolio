import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { PROFILE } from '../data/portfolio'

/*
 * Adapted from copy-any-ui's `about-plan` block:
 * Architectural drafting-grid sheet with bold two-tone heading, scroll-assembling
 * isometric system blocks (AI Agents, ML Models, API & Data, Mobile & Web) with
 * leader-line callouts, risograph side-face hatching, and a scroll-bending truss line.
 */
const LAYERS = [
  {
    id: 'ai',
    label: 'AI AGENTS',
    detail: 'LangGraph · RAG · Tool Calling · Groq',
    accent: 'var(--cobalt)',
  },
  {
    id: 'ml',
    label: 'ML MODELS',
    detail: 'Scikit-learn · LightGBM · PyTorch · OpenCV',
    accent: 'var(--orange)',
  },
  {
    id: 'api',
    label: 'API & DATA',
    detail: 'FastAPI · PostgreSQL · SQLAlchemy · Docker',
    accent: 'var(--ink)',
  },
  {
    id: 'mobile',
    label: 'MOBILE & WEB',
    detail: 'React · Next.js · React Native · Expo · SQLite',
    accent: 'var(--cobalt)',
  },
]

function IsometricSystemStack({ sectionRef }) {
  const shouldReduceMotion = useReducedMotion()
  const [activeLayer, setActiveLayer] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'center 42%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  })

  // Spread -> snug architectural assembly as user scrolls in (0 = exploded, 1 = assembled)
  const yAi = useTransform(smoothProgress, [0, 1], [-44, -2])
  const yMl = useTransform(smoothProgress, [0, 1], [-16, 4])
  const yApi = useTransform(smoothProgress, [0, 1], [14, 10])
  const yMobile = useTransform(smoothProgress, [0, 1], [44, 16])
  const guideOpacity = useTransform(smoothProgress, [0, 0.85, 1], [0.75, 0.4, 0.2])
  const shadowScaleX = useTransform(smoothProgress, [0, 1], [1.08, 0.92])
  const shadowOpacity = useTransform(smoothProgress, [0, 1], [0.09, 0.19])

  const offsets = {
    ai: shouldReduceMotion ? -20 : yAi,
    ml: shouldReduceMotion ? -6 : yMl,
    api: shouldReduceMotion ? 10 : yApi,
    mobile: shouldReduceMotion ? 26 : yMobile,
  }

  const activeInfo = LAYERS.find((l) => l.id === activeLayer) || LAYERS[0]
  const isDimmed = (id) => activeLayer !== null && activeLayer !== id

  return (
    <div className="w-full max-w-[500px] mx-auto flex flex-col items-center">
      <div className="relative w-full">
        {/* Subtle drafting corner ticks */}
        <span
          className="hidden sm:block absolute left-1 top-1 w-4 h-4 border-l-[1.5px] border-t-[1.5px] border-[var(--ink)]/35 pointer-events-none"
          aria-hidden="true"
        />
        <span
          className="hidden sm:block absolute right-1 top-1 w-4 h-4 border-r-[1.5px] border-t-[1.5px] border-[var(--ink)]/35 pointer-events-none"
          aria-hidden="true"
        />
        <span
          className="hidden sm:block absolute left-1 bottom-1 w-4 h-4 border-l-[1.5px] border-b-[1.5px] border-[var(--ink)]/35 pointer-events-none"
          aria-hidden="true"
        />
        <span
          className="hidden sm:block absolute right-1 bottom-1 w-4 h-4 border-r-[1.5px] border-b-[1.5px] border-[var(--ink)]/35 pointer-events-none"
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 540 368"
          className="w-full h-auto block overflow-visible"
          role="img"
          aria-label="Scroll-assembling isometric diagram showing AI Agents, ML Models, API and Data, and Mobile and Web"
        >
          <defs>
            {/* Tactile risograph hatch overlay for side depth */}
            <pattern
              id="riso-hatch"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(42)"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="#0E0E10" strokeWidth="1.2" strokeOpacity="0.18" />
            </pattern>
            <pattern
              id="riso-dots"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="0.9" fill="#0E0E10" fillOpacity="0.12" />
            </pattern>
          </defs>

          {/* Ground shadow that tightens as stack locks together */}
          <motion.ellipse
            cx="270"
            cy="318"
            rx="116"
            ry="24"
            fill="var(--ink)"
            style={{
              scaleX: shouldReduceMotion ? 0.98 : shadowScaleX,
              opacity: shouldReduceMotion ? 0.14 : shadowOpacity,
              transformOrigin: '270px 318px',
            }}
          />

          {/* Vertical dashed alignment guides */}
          <motion.g style={{ opacity: shouldReduceMotion ? 0.45 : guideOpacity }} aria-hidden="true">
            <line x1="194" y1="68" x2="194" y2="282" stroke="var(--cobalt)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="346" y1="68" x2="346" y2="282" stroke="var(--cobalt)" strokeWidth="1.3" strokeDasharray="4 4" />
          </motion.g>

          {/* LAYER 4 (BOTTOM): MOBILE & WEB — Acid Lime */}
          <motion.g
            style={{ y: offsets.mobile, opacity: isDimmed('mobile') ? 0.42 : 1 }}
            className="cursor-pointer transition-opacity duration-200 will-change-transform"
            onMouseEnter={() => setActiveLayer('mobile')}
            onMouseLeave={() => setActiveLayer(null)}
            onClick={() => setActiveLayer((cur) => (cur === 'mobile' ? null : 'mobile'))}
          >
            {/* Isometric slab */}
            <polygon
              points="270,192 378,244 270,296 162,244"
              fill="#E3F545"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="270,192 378,244 270,296 162,244"
              fill="url(#riso-dots)"
            />
            <polygon
              points="162,244 270,296 270,315 162,263"
              fill="#C7DC28"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="378,244 270,296 270,315 378,263"
              fill="#9EB218"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="378,244 270,296 270,315 378,263"
              fill="url(#riso-hatch)"
            />
            {/* Minimalist phone & browser wireframe marks */}
            <polygon points="270,224 316,246 270,268 224,246" fill="#0E0E10" />
            <polygon points="270,231 304,246 270,261 236,246" fill="#FAF8F2" />
            <circle cx="270" cy="246" r="3" fill="#163FE0" />
            {/* Left leader line & clear label outside slab */}
            <line x1="162" y1="244" x2="132" y2="244" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="162" cy="244" r="3.4" fill="#E3F545" stroke="#0E0E10" strokeWidth="1.4" />
            <text
              x="124"
              y="248"
              textAnchor="end"
              fill="var(--ink)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              MOBILE &amp; WEB
            </text>
          </motion.g>

          {/* LAYER 3: API & DATA — Warm Paper */}
          <motion.g
            style={{ y: offsets.api, opacity: isDimmed('api') ? 0.42 : 1 }}
            className="cursor-pointer transition-opacity duration-200 will-change-transform"
            onMouseEnter={() => setActiveLayer('api')}
            onMouseLeave={() => setActiveLayer(null)}
            onClick={() => setActiveLayer((cur) => (cur === 'api' ? null : 'api'))}
          >
            <polygon
              points="270,152 366,198 270,244 174,198"
              fill="#FAF8F2"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="174,198 270,244 270,262 174,216"
              fill="#DDD7C8"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="366,198 270,244 270,262 366,216"
              fill="#C3BCAA"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="366,198 270,244 270,262 366,216"
              fill="url(#riso-hatch)"
            />
            {/* Modular API/DB tiles */}
            <polygon points="240,190 270,176 300,190 270,204" fill="#163FE0" stroke="#0E0E10" strokeWidth="1.4" />
            <polygon points="282,208 310,195 338,208 310,221" fill="#FF5719" stroke="#0E0E10" strokeWidth="1.4" />
            <polygon points="204,206 232,193 260,206 232,219" fill="#0E0E10" stroke="#0E0E10" strokeWidth="1.2" />
            {/* Right leader line & label */}
            <line x1="366" y1="198" x2="398" y2="198" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="366" cy="198" r="3.4" fill="#FAF8F2" stroke="#0E0E10" strokeWidth="1.4" />
            <text
              x="406"
              y="202"
              textAnchor="start"
              fill="var(--ink)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              API &amp; DATA
            </text>
          </motion.g>

          {/* LAYER 2: ML MODELS — Vermilion Orange */}
          <motion.g
            style={{ y: offsets.ml, opacity: isDimmed('ml') ? 0.42 : 1 }}
            className="cursor-pointer transition-opacity duration-200 will-change-transform"
            onMouseEnter={() => setActiveLayer('ml')}
            onMouseLeave={() => setActiveLayer(null)}
            onClick={() => setActiveLayer((cur) => (cur === 'ml' ? null : 'ml'))}
          >
            <polygon
              points="270,112 354,152 270,192 186,152"
              fill="#FF5719"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="270,112 354,152 270,192 186,152"
              fill="url(#riso-dots)"
            />
            <polygon
              points="186,152 270,192 270,210 186,170"
              fill="#DB450D"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="354,152 270,192 270,210 354,170"
              fill="#AF3205"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="354,152 270,192 270,210 354,170"
              fill="url(#riso-hatch)"
            />
            {/* Signal / trend marks */}
            <line x1="234" y1="158" x2="256" y2="147" stroke="#FAF8F2" strokeWidth="4" strokeLinecap="round" />
            <line x1="254" y1="167" x2="288" y2="150" stroke="#E3F545" strokeWidth="4" strokeLinecap="round" />
            <line x1="274" y1="175" x2="306" y2="160" stroke="#FAF8F2" strokeWidth="4" strokeLinecap="round" />
            {/* Left leader line & label */}
            <line x1="186" y1="152" x2="132" y2="152" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="186" cy="152" r="3.4" fill="#FF5719" stroke="#0E0E10" strokeWidth="1.4" />
            <text
              x="124"
              y="156"
              textAnchor="end"
              fill="var(--ink)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              ML MODELS
            </text>
          </motion.g>

          {/* LAYER 1 (TOP): AI AGENTS — Cobalt */}
          <motion.g
            style={{ y: offsets.ai, opacity: isDimmed('ai') ? 0.42 : 1 }}
            className="cursor-pointer transition-opacity duration-200 will-change-transform"
            onMouseEnter={() => setActiveLayer('ai')}
            onMouseLeave={() => setActiveLayer(null)}
            onClick={() => setActiveLayer((cur) => (cur === 'ai' ? null : 'ai'))}
          >
            <polygon
              points="270,70 344,106 270,142 196,106"
              fill="#163FE0"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="196,106 270,142 270,159 196,123"
              fill="#0F30AE"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="344,106 270,142 270,159 344,123"
              fill="#0B227E"
              stroke="#0E0E10"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="344,106 270,142 270,159 344,123"
              fill="url(#riso-hatch)"
            />
            {/* Agent / graph nodes */}
            <line x1="242" y1="106" x2="270" y2="91" stroke="#E3F545" strokeWidth="1.9" />
            <line x1="242" y1="106" x2="270" y2="121" stroke="#E3F545" strokeWidth="1.9" />
            <line x1="270" y1="91" x2="298" y2="106" stroke="#FAF8F2" strokeWidth="1.9" />
            <line x1="270" y1="121" x2="298" y2="106" stroke="#FAF8F2" strokeWidth="1.9" />
            <circle cx="242" cy="106" r="5" fill="#E3F545" stroke="#0E0E10" strokeWidth="1.4" />
            <circle cx="270" cy="91" r="5" fill="#FAF8F2" stroke="#0E0E10" strokeWidth="1.4" />
            <circle cx="270" cy="121" r="5" fill="#FF5719" stroke="#0E0E10" strokeWidth="1.4" />
            <circle cx="298" cy="106" r="5" fill="#E3F545" stroke="#0E0E10" strokeWidth="1.4" />
            {/* Right leader line & label */}
            <line x1="344" y1="106" x2="398" y2="106" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="344" cy="106" r="3.4" fill="#163FE0" stroke="#0E0E10" strokeWidth="1.4" />
            <text
              x="406"
              y="110"
              textAnchor="start"
              fill="var(--cobalt)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              AI AGENTS
            </text>
          </motion.g>
        </svg>
      </div>

      {/* Interactive layer readout chip (updates on hover / click) */}
      <div className="mt-2 min-h-[38px] flex items-center justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border-[1.5px] border-[var(--ink)] shadow-[2px_2px_0_var(--ink)] font-mono-ui text-xs">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: activeInfo.accent }}
          />
          <span className="font-bold">{activeInfo.label}</span>
          <span className="text-[var(--muted)]">{activeInfo.detail}</span>
        </div>
      </div>
    </div>
  )
}

export default function AboutSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const archPath = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      'M0,58 Q360,52 720,48 T1440,58',
      'M0,58 Q360,12 720,8 T1440,58',
      'M0,58 Q360,36 720,30 T1440,58',
    ],
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-x-clip border-b-2 border-[var(--ink)] py-16 sm:py-22"
      style={{
        backgroundColor: 'var(--paper)',
        backgroundImage:
          'linear-gradient(var(--rule) 1px, transparent 1px), linear-gradient(90deg, var(--rule) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        backgroundPosition: 'center top',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'color-mix(in srgb, var(--paper) 64%, transparent)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight mb-7 flex flex-col gap-1.5 sm:gap-2">
              <span className="block">A BUILDER</span>
              <span className="block text-[var(--cobalt)]">AT HEART.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[var(--ink-soft)] max-w-2xl bg-[var(--paper)]/92 p-5 sm:p-6 rounded-xl border-[1.5px] border-[var(--ink)] shadow-[5px_5px_0_var(--ink)]">
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <IsometricSystemStack sectionRef={sectionRef} />
          </div>
        </div>
      </div>

      {/* Scroll-bending architectural truss line along bottom edge */}
      <svg
        viewBox="0 0 1440 66"
        preserveAspectRatio="none"
        className="relative z-10 w-full h-11 mt-10 block pointer-events-none"
        aria-hidden="true"
      >
        <motion.path
          d={archPath}
          fill="none"
          stroke="var(--cobalt)"
          strokeWidth="2.4"
          strokeDasharray="8 6"
        />
        <line x1="0" y1="58" x2="1440" y2="58" stroke="var(--ink)" strokeWidth="1.5" strokeOpacity="0.35" />
      </svg>
    </section>
  )
}
