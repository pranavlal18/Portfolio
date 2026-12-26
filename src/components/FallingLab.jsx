import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { LAB_PROJECTS } from '../data/portfolio'

/*
 * Concave CSS-3D curved gallery (adapted from copy-any-ui's `curved-gallery` block)
 * restoring all bespoke riso poster graphics & real project logos, with smooth
 * auto-drift that pauses on hover plus full drag, wheel, keyboard, and arrow navigation.
 */
const RING_ITEMS = LAB_PROJECTS
const COUNT = RING_ITEMS.length
const STEP_DEG = 360 / COUNT
const AUTO_SPEED = 4.2 // deg/sec right-to-left continuous drift (~86s per turn)

const mod = (n, m) => ((n % m) + m) % m

const isReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const DARK_STYLES = new Set([
  'photo',
  'dudhwala',
  'bingetime',
  'fridge',
  'ssc',
  'focuslog',
  'cobalt-rings',
  'orange-bars',
  'ink-sun',
  'cobalt-amp',
  'orange-crescent',
])

const SCRIM_DARK_STYLES = new Set([
  'photo',
  'dudhwala',
  'fridge',
  'ssc',
  'focuslog',
  'cobalt-rings',
  'orange-bars',
  'cobalt-amp',
  'orange-crescent',
])

function PosterArtwork({ style }) {
  switch (style) {
    case 'cobalt-rings':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#163FE0" />
          {[5, 4, 3, 2, 1].map((k) => (
            <circle key={k} cx="560" cy="320" r={k * 105} fill={k % 2 ? '#EAE3D2' : '#163FE0'} />
          ))}
        </svg>
      )
    case 'ink-dial':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#D7E6D8" />
          <g transform="translate(400 380)">
            {Array.from({ length: 24 }, (_, k) => (
              <rect
                key={k}
                x="-11"
                y="-245"
                width="22"
                height={42 + k * 5.5}
                fill="#0E0E10"
                transform={`rotate(${(k + 1) * 15})`}
              />
            ))}
          </g>
        </svg>
      )
    case 'orange-bars':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#FF5719" />
          {Array.from({ length: 6 }, (_, k) => (
            <rect
              key={k}
              x={72 + k * 112}
              y={160 + (k % 3) * 85}
              width="76"
              height={420 - (k % 3) * 65}
              fill="#0E0E10"
            />
          ))}
        </svg>
      )
    case 'lime-halves':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#E3F545" />
          {[0, 1, 2].map((k) => {
            const cx = k % 2 ? 500 : 300
            const cy = 210 + k * 175
            return (
              <path
                key={k}
                d={`M ${cx - 165} ${cy} A 165 165 0 0 1 ${cx + 165} ${cy} Z`}
                fill="#0E0E10"
              />
            )
          })}
        </svg>
      )
    case 'bone-halftone':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#EAE3D2" />
          {Array.from({ length: 8 }, (_, y) =>
            Array.from({ length: 9 }, (_, x) => {
              const d = Math.hypot(x - 5.5, y - 3) / 7
              return (
                <circle
                  key={`${x}-${y}`}
                  cx={60 + x * 85}
                  cy={120 + y * 75}
                  r={Math.max(4, 34 * (1 - d))}
                  fill="#163FE0"
                />
              )
            }),
          )}
        </svg>
      )
    case 'ink-sun':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#0E0E10" />
          <circle cx="400" cy="390" r="250" fill="#FF5719" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <rect key={k} x="0" y={410 + k * 40} width="800" height={7 + k * 4} fill="#0E0E10" />
          ))}
        </svg>
      )
    case 'pastel-steps':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#C7D6FF" />
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={k * 160} y={560 - k * 95} width="160" height="880" fill="#163FE0" />
          ))}
        </svg>
      )
    case 'cobalt-amp':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#163FE0" />
          <text
            x="80"
            y="620"
            fill="#FCD5C4"
            fontFamily="Anton, Impact, sans-serif"
            fontWeight="700"
            fontSize="720"
          >
            &amp;
          </text>
        </svg>
      )
    case 'peach-smear':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#FCD5C4" />
          {[0, 1, 2].map((row) => {
            const y = 210 + row * 165
            const flip = row % 2 ? -1 : 1
            const from = row % 2 ? 620 : 180
            return Array.from({ length: 10 }, (_, idx) => {
              const k = 9 - idx
              return (
                <ellipse
                  key={`${row}-${k}`}
                  cx={from + flip * k * 40}
                  cy={y}
                  rx={74 + k * 2}
                  ry="52"
                  fill="#0E0E10"
                  fillOpacity={k === 0 ? 1 : 0.16}
                />
              )
            })
          })}
        </svg>
      )
    case 'orange-crescent':
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#FF5719" />
          <circle cx="380" cy="380" r="260" fill="#EAE3D2" />
          <circle cx="495" cy="325" r="225" fill="#FF5719" />
        </svg>
      )
    case 'bone-grid':
    default:
      return (
        <svg viewBox="0 0 800 880" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="800" height="880" fill="#EAE3D2" />
          {[80, 200, 320, 440, 560, 680].map((gx) => (
            <line key={gx} x1={gx} y1="90" x2={gx} y2="660" stroke="#0E0E10" strokeWidth="3" />
          ))}
          {[120, 230, 340, 450, 560].map((gy) => (
            <line key={gy} x1="60" y1={gy} x2="740" y2={gy} stroke="#0E0E10" strokeWidth="3" />
          ))}
          <circle cx="590" cy="240" r="88" fill="#E3F545" />
        </svg>
      )
  }
}

function CardMedia({ project }) {
  const s = project.posterStyle

  if (s === 'dudhwala' || s === 'focuslog') {
    return (
      <div
        className="absolute inset-0"
        style={{ background: s === 'dudhwala' ? '#2C3B4D' : '#13161B' }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    )
  }

  if (s === 'photo') {
    return (
      <div className="absolute inset-0 bg-[#0E0E10]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    )
  }

  if (s === 'bingetime') {
    return (
      <div className="absolute inset-0 flex flex-col bg-[#F3F0E8]">
        <div className="h-[10%] bg-[#E3F545] shrink-0" aria-hidden="true" />
        <div className="flex-1 flex items-center justify-center p-4 pb-20 sm:pb-24 min-h-0">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-[58%] max-w-[140px] aspect-square object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[36%] min-h-[76px] bg-[#0E0E10]" aria-hidden="true" />
      </div>
    )
  }

  if (s === 'fridge') {
    return (
      <div className="absolute inset-0 bg-[#245C45] flex items-center justify-center p-4 pb-16">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-[78%] aspect-square object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    )
  }

  if (s === 'expense') {
    return (
      <div className="absolute inset-0 bg-[#F4FAF7] flex items-center justify-center p-4 pb-16">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-[74%] aspect-square object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    )
  }

  if (s === 'ssc') {
    return (
      <div className="absolute inset-0 bg-[#1E54E7] flex items-center justify-center p-4 pb-16">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-[68%] aspect-square object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    )
  }

  return (
    <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]">
      <PosterArtwork style={s} />
    </div>
  )
}

export default function FallingLab({ onSelectProject }) {
  const stageRef = useRef(null)
  const ringRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)

  const stateRef = useRef({
    angle: 0,
    vel: 0,
    target: null,
    hovered: false,
    focused: false,
    dragging: false,
    didDrag: false,
    startX: 0,
    lastX: 0,
    lastT: 0,
    activeIdx: 0,
  })

  const applyTransform = useCallback(() => {
    if (ringRef.current) {
      ringRef.current.style.transform = `translateZ(var(--c)) rotateY(${stateRef.current.angle.toFixed(3)}deg)`
    }
  }, [])

  const syncActive = useCallback(() => {
    const st = stateRef.current
    const idx = mod(Math.round(st.angle / STEP_DEG), COUNT)
    if (idx !== st.activeIdx) {
      st.activeIdx = idx
      setActiveIdx(idx)
    }
  }, [])

  const stepBy = useCallback((delta) => {
    const st = stateRef.current
    const baseAngle = st.target !== null ? st.target : Math.round(st.angle / STEP_DEG) * STEP_DEG
    st.vel = 0
    st.target = baseAngle + delta * STEP_DEG
  }, [])

  useEffect(() => {
    const st = stateRef.current
    const el = stageRef.current
    let raf = 0
    let prev = performance.now()
    let inView = false
    applyTransform()

    const tick = (now) => {
      if (!inView || document.hidden) {
        raf = 0
        return
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000))
      prev = now

      if (st.dragging) {
        // Controlled directly by pointer movement
      } else if (st.target !== null) {
        const diff = st.target - st.angle
        if (Math.abs(diff) < 0.04) {
          st.angle = st.target
          st.target = null
        } else {
          st.angle += diff * Math.min(1, dt * 8.5)
        }
      } else if (Math.abs(st.vel) > 0.2) {
        st.angle += st.vel * dt
        st.vel *= Math.exp(-dt * 4.2)
      } else {
        st.vel = 0
        if (!st.hovered && !st.focused && !isReducedMotion()) {
          st.angle += AUTO_SPEED * dt
        }
      }

      applyTransform()
      syncActive()
      raf = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (!raf && inView && !document.hidden) {
        prev = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting)
        if (inView) startLoop()
        else if (raf) {
          cancelAnimationFrame(raf)
          raf = 0
        }
      },
      { rootMargin: '120px 0px' },
    )
    if (el) io.observe(el)

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      } else {
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [applyTransform, syncActive])

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const st = stateRef.current
    st.dragging = false
    st.didDrag = false
    st.startX = e.clientX
    st.lastX = e.clientX
    st.lastT = performance.now()
    st.vel = 0
    st.target = null
  }

  const onPointerMove = (e) => {
    const st = stateRef.current
    if (st.lastT === 0) return
    if (e.pointerType === 'mouse' && e.buttons === 0) {
      endDrag(e)
      return
    }
    const totalDx = e.clientX - st.startX
    if (!st.dragging && Math.abs(totalDx) > 6) {
      st.dragging = true
      st.didDrag = true
      stageRef.current?.setPointerCapture?.(e.pointerId)
    }
    if (!st.dragging) return

    const now = performance.now()
    const dt = Math.max(0.008, (now - st.lastT) / 1000)
    const dx = e.clientX - st.lastX
    const sens = window.innerWidth < 640 ? 0.16 : 0.11
    st.angle -= dx * sens
    st.vel = -(dx * sens) / dt
    st.lastX = e.clientX
    st.lastT = now
  }

  const endDrag = (e) => {
    const st = stateRef.current
    if (st.dragging && stageRef.current?.hasPointerCapture?.(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId)
    }
    st.dragging = false
    st.lastT = 0
    if (st.didDrag) {
      // Clear didDrag on next tick so click handler sees it and skips opening modal
      setTimeout(() => {
        st.didDrag = false
      }, 0)
    }
  }

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const handleWheel = (e) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey
      if (!isHorizontal) return
      e.preventDefault()
      const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      const st = stateRef.current
      st.target = null
      st.vel = 0
      st.angle += delta * 0.12
    }
    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      stepBy(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      stepBy(-1)
    }
  }

  const handleCardClick = (project) => {
    if (stateRef.current.didDrag) return
    onSelectProject(project)
  }

  const currentProject = RING_ITEMS[activeIdx] || RING_ITEMS[0]

  return (
    <section
      aria-labelledby="lab-title"
      className="cg-section bg-[var(--paper)] text-[var(--ink)] border-b-2 border-[var(--ink)] relative overflow-hidden"
    >
      {/* Top header */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-16 text-center">
        <h2
          id="lab-title"
          className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mb-4"
        >
          PROJECT <span className="text-[var(--cobalt)]">WALL</span>
        </h2>
        <p className="text-sm sm:text-base text-[var(--ink-soft)] max-w-xl mx-auto leading-relaxed mb-5">
          Shipped apps, AI agents, and tools on a curved wall. Hover to pause, drag or use arrows to browse, and click any card to inspect.
        </p>

        <div className="flex items-center justify-center">
          <a
            href="https://github.com/pranavlal18?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-ui text-xs font-bold px-4 py-2 rounded-full bg-[#E3F545] text-[#0E0E10] border-[1.5px] border-[#0E0E10] shadow-[2px_2px_0_#0E0E10] hover:-translate-y-0.5 transition-transform focus-ring"
          >
            All repos <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {/* Interactive Concave CSS-3D Ring Stage */}
      <div
        ref={stageRef}
        className="cg-stage cursor-grab active:cursor-grabbing select-none focus-ring"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project wall gallery"
        onMouseEnter={() => {
          stateRef.current.hovered = true
        }}
        onMouseLeave={() => {
          stateRef.current.hovered = false
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) {
            stateRef.current.focused = true
          }
        }}
        onBlur={() => {
          stateRef.current.focused = false
        }}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <ul
          ref={ringRef}
          className="cg-ring"
          style={{ '--count': COUNT }}
          aria-live="off"
        >
          {RING_ITEMS.map((project, i) => {
            const isDark = DARK_STYLES.has(project.posterStyle)
            const hasDarkScrim = SCRIM_DARK_STYLES.has(project.posterStyle)
            const fg = isDark ? '#FAF8F2' : '#0E0E10'
            const subFg = isDark ? 'rgba(250,248,242,0.82)' : 'rgba(14,14,16,0.72)'

            return (
              <li
                key={project.id}
                className="cg-card"
                style={{ '--a': `${-i * STEP_DEG}deg` }}
              >
                <button
                  type="button"
                  onClick={() => handleCardClick(project)}
                  style={{ color: fg }}
                  className="group relative flex flex-col justify-end w-full h-full p-0 border-0 cursor-pointer text-left focus-ring overflow-hidden bg-[#0E0E10]"
                >
                  <CardMedia project={project} />

                  {/* Readability wash matching the original poster aesthetic */}
                  {hasDarkScrim ? (
                    <div
                      className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(14,14,16,0) 0%, rgba(14,14,16,0.58) 52%, rgba(14,14,16,0.92) 100%)',
                      }}
                    />
                  ) : !isDark ? (
                    <div
                      className="absolute inset-x-0 bottom-0 h-[40%] pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(243,240,232,0) 0%, rgba(243,240,232,0.84) 52%, rgba(243,240,232,0.96) 100%)',
                      }}
                    />
                  ) : null}

                  <div className="relative z-10 w-full p-3.5">
                    <div className="font-display text-[1.12rem] sm:text-xl leading-[0.95] flex items-end justify-between gap-2 mb-0.5">
                      <span className="truncate">{project.title}</span>
                      <ArrowUpRight
                        size={14}
                        className="shrink-0"
                        style={{ color: isDark ? '#E3F545' : '#0E0E10' }}
                      />
                    </div>
                    {project.subtitle && (
                      <div
                        className="font-mono-ui text-[10px] font-semibold truncate mb-1.5"
                        style={{ color: subFg }}
                      >
                        {project.subtitle}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-ui text-[9.5px] font-bold px-1.5 py-0.5 rounded-full border"
                          style={{
                            background: isDark ? 'rgba(14,14,16,0.74)' : 'rgba(255,255,255,0.82)',
                            borderColor: isDark ? 'rgba(255,255,255,0.34)' : '#0E0E10',
                            color: fg,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Bottom Prev / Active Title / Next Navigation Bar (no digits, no pause/resume) */}
      <div
        className="relative z-10 flex items-center justify-center px-5 pt-2"
        onMouseEnter={() => {
          stateRef.current.hovered = true
        }}
        onMouseLeave={() => {
          stateRef.current.hovered = false
        }}
      >
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[var(--surface)]/95 border-[1.5px] border-[var(--ink)] shadow-[2px_2px_0_var(--ink)] max-w-full">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#E3F545] hover:text-[#0E0E10] cursor-pointer transition-colors shrink-0 focus-ring"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(currentProject)}
            className="font-mono-ui text-xs font-bold px-2.5 truncate max-w-[190px] sm:max-w-xs hover:text-[var(--orange)] cursor-pointer transition-colors focus-ring"
          >
            {currentProject.title}
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#E3F545] hover:text-[#0E0E10] cursor-pointer transition-colors shrink-0 focus-ring"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
