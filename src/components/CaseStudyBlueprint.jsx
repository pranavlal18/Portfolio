import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowUpRight,
  Compass,
  Fuel,
  ShieldCheck,
  Waves,
  Wind,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { SELECTED_WORK } from '../data/portfolio'

const STAGES = [
  {
    id: 'ingest',
    step: '01',
    label: 'Ocean & IMD',
    detail: 'Reads wave height, wind speed, currents, and active coastal alerts.',
  },
  {
    id: 'boat',
    step: '02',
    label: 'Boat Limits',
    detail: 'Checks sea conditions against the specific vessel size & tank capacity.',
  },
  {
    id: 'graph',
    step: '03',
    label: 'LangGraph Engine',
    detail: '9-node stateful pipeline with red-alert short-circuit & rule fallback.',
  },
  {
    id: 'pfz',
    step: '04',
    label: 'PFZ & Fuel',
    detail: 'Ranks INCOIS fishing zones by utility score and round-trip fuel math.',
  },
  {
    id: 'voice',
    step: '05',
    label: 'Voice Output',
    detail: 'Generates bilingual EN / Malayalam advice spoken via Edge-TTS.',
  },
]

const SCENARIOS = [
  {
    id: 'go',
    badge: 'GO',
    color: '#E3F545',
    ink: '#0E0E10',
    wave: '0.9 m',
    wind: '11 kt',
    alert: 'None',
    zone: 'Zone A · 14 km W',
    fuel: 'Within tank limit',
    note: 'Safe sailing window. Favorable current alignment to the top-ranked PFZ zone.',
    statusLabel: 'CLEAR ROUTE · PFZ-A',
    target: { x: 96, y: 58, label: 'ZONE A' },
    route: 'M 250 112 Q 186 78 96 58',
    waveAmp: 4,
    waveFreq: 2,
    wavePeriod: 3.6,
    hazard: false,
    blocked: false,
    Icon: ShieldCheck,
  },
  {
    id: 'caution',
    badge: 'CAUTION',
    color: '#FF9E19',
    ink: '#0E0E10',
    wave: '1.9 m',
    wind: '20 kt',
    alert: 'Swell Watch',
    zone: 'Zone B · 9 km NW',
    fuel: 'Keep 25% reserve',
    note: 'Moderate swell near outer reef. Prefer closer sheltered zones and monitor afternoon wind.',
    statusLabel: 'DIVERTED · SHELTERED',
    target: { x: 162, y: 52, label: 'ZONE B' },
    route: 'M 250 112 Q 214 78 162 52',
    waveAmp: 8.5,
    waveFreq: 3,
    wavePeriod: 2.3,
    hazard: true,
    blocked: false,
    Icon: AlertTriangle,
  },
  {
    id: 'nogo',
    badge: 'NO-GO',
    color: '#FF5719',
    ink: '#0E0E10',
    wave: '3.6 m',
    wind: '36 kt',
    alert: 'IMD Red Alert',
    zone: 'Harbor Hold',
    fuel: 'Trip blocked',
    note: 'Pipeline short-circuits directly to NO_GO on red alerts and cyclone warnings.',
    statusLabel: 'HOLD AT HARBOR · RED ALERT',
    target: { x: 250, y: 112, label: 'HOLD' },
    route: 'M 250 112 Q 186 78 96 58',
    waveAmp: 13.5,
    waveFreq: 4,
    wavePeriod: 1.5,
    hazard: true,
    blocked: true,
    Icon: AlertTriangle,
  },
]

function buildWavePath(amp, freq, offset = 0, yBase = 24) {
  const pts = []
  for (let x = 0; x <= 320; x += 8) {
    const t = (x / 320) * Math.PI * 2 * freq + offset
    const y = yBase + Math.sin(t) * amp
    pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`)
  }
  return `${pts.join(' ')} L 320 46 L 0 46 Z`
}

const RADAR_CX = 250
const RADAR_CY = 112
const RADAR_R = 168

function buildRadarTrailSlices(slices = 10, spanDeg = 56) {
  const step = spanDeg / slices
  return Array.from({ length: slices }, (_, i) => {
    const a1 = (i * step * Math.PI) / 180
    const a2 = ((i + 1) * step * Math.PI) / 180
    const x1 = -RADAR_R * Math.sin(a1)
    const y1 = -RADAR_R * Math.cos(a1)
    const x2 = -RADAR_R * Math.sin(a2)
    const y2 = -RADAR_R * Math.cos(a2)
    const t = 1 - i / slices
    return {
      d: `M 0 0 L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${RADAR_R} ${RADAR_R} 0 0 0 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`,
      opacity: (0.24 * t * t).toFixed(3),
    }
  })
}

const RADAR_TRAIL_SLICES = buildRadarTrailSlices()

function CoastalScenarioVisual({ scenario }) {
  const shouldReduceMotion = useReducedMotion()
  const waveLine = buildWavePath(scenario.waveAmp, scenario.waveFreq, 0, 22)
    .replace(' L 320 46 L 0 46 Z', '')
  const waveFill = buildWavePath(scenario.waveAmp, scenario.waveFreq, 0, 22)
  const waveAlt = buildWavePath(scenario.waveAmp * 0.72, scenario.waveFreq + 0.5, 1.8, 26)
    .replace(' L 320 46 L 0 46 Z', '')

  return (
    <div className="rounded-xl bg-[#0A111E] border border-white/12 overflow-hidden flex flex-col">
      {/* Mini telemetry header */}
      <div className="px-3.5 py-2 border-b border-white/10 bg-[#101A2B] flex items-center justify-between gap-2 font-mono-ui text-[10px] uppercase tracking-wider">
        <span className="flex items-center gap-1.5 text-white/75">
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: scenario.color }}
          />
          {scenario.statusLabel}
        </span>
        <span style={{ color: scenario.color }}>10.52°N · 76.19°E</span>
      </div>

      {/* Kerala Coast Radar & Route Chart */}
      <div className="relative aspect-[340/160] sm:aspect-auto sm:h-[188px] w-full overflow-hidden bg-[#0A111E]">
        <svg
          viewBox="0 0 340 160"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label={`Illustrative maritime radar showing ${scenario.badge} scenario`}
        >
          <defs>
            <radialGradient id={`radar-glow-${scenario.id}`} cx="250" cy="112" r="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={scenario.color} stopOpacity="0.18" />
              <stop offset="55%" stopColor={scenario.color} stopOpacity="0.04" />
              <stop offset="100%" stopColor="#0A111E" stopOpacity="0" />
            </radialGradient>
            <pattern id="sea-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
            </pattern>
            <clipPath id={`radar-scope-${scenario.id}`}>
              <circle cx={RADAR_CX} cy={RADAR_CY} r={RADAR_R} />
            </clipPath>
          </defs>

          {/* Sea chart grid + glow */}
          <rect width="340" height="160" fill="#0A111E" />
          <rect width="340" height="160" fill="url(#sea-grid)" />
          <rect width="340" height="160" fill={`url(#radar-glow-${scenario.id})`} />

          {/* Range rings centered on harbor */}
          {[56, 112, 168].map((r, idx) => (
            <g key={r}>
              <circle
                cx="250"
                cy="112"
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="0.9"
                strokeDasharray={idx === 2 ? '3 4' : undefined}
              />
              <text
                x={250 - r + 4}
                y="110"
                fill="rgba(255,255,255,0.34)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="7"
              >
                {(idx + 1) * 5}km
              </text>
            </g>
          ))}

          {/* Smoothly rotating radar sweep locked to exact harbor center (250, 112) */}
          <g clipPath={`url(#radar-scope-${scenario.id})`}>
            <g transform={`translate(${RADAR_CX} ${RADAR_CY})`}>
              <g transform="rotate(-52)">
                {!shouldReduceMotion && (
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="-52 0 0"
                    to="308 0 0"
                    dur="6.5s"
                    repeatCount="indefinite"
                  />
                )}
                {RADAR_TRAIL_SLICES.map((slice, idx) => (
                  <path
                    key={idx}
                    d={slice.d}
                    fill={scenario.color}
                    fillOpacity={slice.opacity}
                  />
                ))}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2={-RADAR_R}
                  stroke={scenario.color}
                  strokeWidth="1.4"
                  strokeOpacity="0.82"
                />
              </g>
            </g>
          </g>

          {/* Outer swell / storm perimeter */}
          {scenario.hazard && (
            <g>
              <circle
                cx={scenario.blocked ? 105 : 74}
                cy={scenario.blocked ? 68 : 66}
                r={scenario.blocked ? 78 : 54}
                fill={scenario.color}
                fillOpacity={scenario.blocked ? '0.16' : '0.1'}
                stroke={scenario.color}
                strokeWidth="1.2"
                strokeDasharray="5 4"
              />
              <text
                x={scenario.blocked ? 56 : 38}
                y={scenario.blocked ? 30 : 38}
                fill={scenario.color}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="7.5"
                fontWeight="700"
              >
                {scenario.blocked ? 'RED ALERT ZONE' : 'OUTER SWELL'}
              </text>
            </g>
          )}

          {/* Stylized Kerala Coastline land mass (right side) */}
          <path
            d="M 262 0 C 254 26, 260 54, 250 86 C 244 104, 248 130, 264 160 L 340 160 L 340 0 Z"
            fill="#152236"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <text
            x="278"
            y="84"
            fill="rgba(255,255,255,0.34)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.5"
            letterSpacing="1.2"
          >
            KERALA
          </text>
          <text
            x="278"
            y="95"
            fill="rgba(255,255,255,0.26)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="6.5"
            letterSpacing="1"
          >
            COAST
          </text>

          {/* Route arc */}
          <motion.path
            d={scenario.route}
            fill="none"
            stroke={scenario.blocked ? 'rgba(255,87,25,0.45)' : scenario.color}
            strokeWidth="2.2"
            strokeDasharray={scenario.blocked ? '4 5' : scenario.id === 'caution' ? '6 4' : undefined}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Blocked X marker on NO-GO */}
          {scenario.blocked && (
            <g transform="translate(174 82)">
              <circle r="10" fill="#0A111E" stroke="#FF5719" strokeWidth="1.8" />
              <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#FF5719" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* Target PFZ beacon (GO / CAUTION) */}
          {!scenario.blocked && (
            <g transform={`translate(${scenario.target.x} ${scenario.target.y})`}>
              <motion.circle
                initial={{ r: 6, opacity: 0.85 }}
                fill="none"
                stroke={scenario.color}
                strokeWidth="1.4"
                animate={{ r: [6, 17], opacity: [0.85, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              />
              <circle r="4.5" fill={scenario.color} stroke="#0A111E" strokeWidth="1.4" />
              <text
                x="0"
                y="-11"
                textAnchor="middle"
                fill={scenario.color}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8"
                fontWeight="700"
              >
                {scenario.target.label}
              </text>
            </g>
          )}

          {/* Harbor beacon */}
          <g transform="translate(250 112)">
            {scenario.blocked && (
              <motion.circle
                initial={{ r: 7, opacity: 0.9 }}
                fill="none"
                stroke={scenario.color}
                strokeWidth="1.6"
                animate={{ r: [7, 20], opacity: [0.9, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
            <circle r="4.5" fill="#FAF8F2" stroke="#0A111E" strokeWidth="1.5" />
            <text
              x="10"
              y="3"
              fill="#FAF8F2"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="7.5"
              fontWeight="700"
            >
              HARBOR
            </text>
          </g>

          {/* Compass rose */}
          <g transform="translate(26 24)" fill="rgba(255,255,255,0.45)" fontFamily="IBM Plex Mono, monospace" fontSize="7">
            <circle r="10" fill="rgba(10,17,30,0.6)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.9" />
            <path d="M 0 -7 L 2.2 0 L 0 -1.5 L -2.2 0 Z" fill={scenario.color} />
            <text x="0" y="-12.5" textAnchor="middle">N</text>
          </g>
        </svg>
      </div>

      {/* Live Sea-State Wave Strip */}
      <div className="border-t border-white/10 bg-[#0D1626] px-3.5 pt-2 pb-1 flex items-center justify-between gap-2 font-mono-ui text-[10px] uppercase text-white/60">
        <span>Sea State Profile</span>
        <span style={{ color: scenario.color }}>
          {scenario.wave} swell · {scenario.wind} wind
        </span>
      </div>
      <div className="relative h-10 bg-[#0D1626] overflow-hidden">
        <svg viewBox="0 0 320 46" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <defs>
            <linearGradient id={`wave-fill-${scenario.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={scenario.color} stopOpacity="0.34" />
              <stop offset="100%" stopColor={scenario.color} stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path d={waveFill} fill={`url(#wave-fill-${scenario.id})`} />
          <motion.path
            d={waveAlt}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
            animate={{ x: [0, -16, 0] }}
            transition={{ duration: scenario.wavePeriod * 1.3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d={waveLine}
            fill="none"
            stroke={scenario.color}
            strokeWidth="2"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: scenario.wavePeriod, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    </div>
  )
}

export default function CaseStudyBlueprint({ onSelectProject }) {
  const fisherman = SELECTED_WORK.find((p) => p.id === 'fisherman')
  const [activeStage, setActiveStage] = useState(2)
  const [scenarioId, setScenarioId] = useState('go')
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0]
  const StatusIcon = scenario.Icon

  return (
    <section
      aria-labelledby="case-study-title"
      className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-b-2 border-[var(--ink)] overflow-x-clip"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Editorial Overview + Interactive 5-Stage Pipeline */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <h2
              id="case-study-title"
              className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.9] mb-4"
            >
              FISHERMAN
              <br />
              <span className="text-[var(--orange)]">SAFETY AGENT</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-soft)] mb-6 max-w-md">
              Marine safety advisory built for the Kerala coast — fusing ocean telemetry, INCOIS PFZ forecasts, IMD alerts, and per-boat limits into spoken Malayalam guidance.
            </p>

            {/* Interactive Step List */}
            <div className="space-y-2 mb-6">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeStage
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border-[1.5px] transition-all cursor-pointer flex items-start gap-3 focus-ring ${
                      isActive
                        ? 'bg-[#0E0E10] text-[#FAF8F2] border-[#0E0E10] shadow-[3px_3px_0_var(--orange)]'
                        : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--rule)] hover:border-[var(--ink)]'
                    }`}
                  >
                    <span
                      className={`font-mono-ui text-xs font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${
                        isActive ? 'bg-[#E3F545] text-[#0E0E10]' : 'bg-[var(--paper-2)] text-[var(--muted)]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="min-w-0">
                      <span className="font-bold text-sm block leading-tight">{stage.label}</span>
                      {isActive && (
                        <span className="text-xs text-white/75 block mt-1 leading-relaxed">
                          {stage.detail}
                        </span>
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(fisherman)}
              className="btn-primary-zine focus-ring"
            >
              View Case Study
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </button>
            <a
              href={fisherman.repo}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-zine focus-ring"
            >
              <FaGithub size={15} />
              GitHub
            </a>
          </div>
        </div>

        {/* Right: Interactive Marine Advisory Console Card */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 rounded-2xl bg-[#0F1724] text-[#F3F0E8] border-2 border-[#0E0E10] shadow-[7px_7px_0_var(--cobalt)] overflow-hidden flex flex-col">
            {/* Console top bar with GO / CAUTION / NO-GO switcher */}
            <div className="px-5 py-4 bg-[#172133] border-b border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono-ui text-xs uppercase tracking-wider text-white/70">
                <span className="w-2 h-2 rounded-full bg-[#E3F545]" />
                <span>Advisory Console · Illustrative Scenario</span>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#0B111C] border border-white/15">
                {SCENARIOS.map((s) => {
                  const active = s.id === scenarioId
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setScenarioId(s.id)}
                      className="relative px-3 py-1 rounded-full font-mono-ui text-xs font-bold cursor-pointer transition-colors"
                      style={{ color: active ? s.ink : '#C7CDD8' }}
                    >
                      {active && (
                        <motion.span
                          layoutId="marine-status-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full"
                          style={{ background: s.color }}
                        />
                      )}
                      <span className="relative z-10">{s.badge}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Live animated decision display */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  {/* Main status banner */}
                  <div
                    className="rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 border border-white/10"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: scenario.color, color: scenario.ink }}
                      >
                        <StatusIcon size={24} strokeWidth={2.4} />
                      </span>
                      <div>
                        <span className="font-mono-ui text-xs uppercase tracking-widest text-white/60 block">
                          Decision
                        </span>
                        <span className="font-display text-3xl sm:text-4xl leading-none" style={{ color: scenario.color }}>
                          {scenario.badge}
                        </span>
                      </div>
                    </div>

                    <div className="text-right font-mono-ui text-xs">
                      <div className="text-white/60 uppercase">Alert Gate</div>
                      <div className="font-bold text-sm text-white">{scenario.alert}</div>
                    </div>
                  </div>

                  {/* Readout grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-lg bg-[#172133] border border-white/10">
                      <Waves size={15} className="text-[#6E95FF] mb-1.5" />
                      <div className="font-mono-ui text-[10px] uppercase text-white/55">Waves</div>
                      <div className="font-bold text-sm">{scenario.wave}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#172133] border border-white/10">
                      <Wind size={15} className="text-[#E3F545] mb-1.5" />
                      <div className="font-mono-ui text-[10px] uppercase text-white/55">Wind</div>
                      <div className="font-bold text-sm">{scenario.wind}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#172133] border border-white/10">
                      <Compass size={15} className="text-[#FF9E19] mb-1.5" />
                      <div className="font-mono-ui text-[10px] uppercase text-white/55">PFZ Rank</div>
                      <div className="font-bold text-xs leading-snug mt-0.5">{scenario.zone}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#172133] border border-white/10">
                      <Fuel size={15} className="text-[#FF5719] mb-1.5" />
                      <div className="font-mono-ui text-[10px] uppercase text-white/55">Fuel</div>
                      <div className="font-bold text-xs leading-snug mt-0.5">{scenario.fuel}</div>
                    </div>
                  </div>

                  {/* Scenario Note + Interactive Kerala Coast Radar & Sea-State Visual */}
                  <div className="space-y-3.5">
                    <CoastalScenarioVisual scenario={scenario} />
                    <p className="text-sm sm:text-[0.95rem] text-white/85 leading-relaxed">
                      {scenario.note}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
